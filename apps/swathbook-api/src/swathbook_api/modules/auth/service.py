# Register, email confirmation, login, refresh and logout logic, kept free of HTTP details
import secrets
import uuid
from datetime import UTC, datetime

from sqlalchemy import select, update
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from swathbook_api.config.auth import AuthConfig
from swathbook_api.core import security
from swathbook_api.modules.auth.model import EmailConfirmationCode, RefreshToken
from swathbook_api.modules.auth.schemas import RegisterRequest, TokenResponse
from swathbook_api.modules.users.model import User
from swathbook_api.modules.users.schemas import UserResponse


class AccountExists(Exception):
    pass


class InvalidCredentials(Exception):
    pass


class EmailNotConfirmed(Exception):
    pass


class InvalidRefreshToken(Exception):
    pass


class InvalidCode(Exception):
    pass


def register(db: Session, data: RegisterRequest) -> User:
    fields = data.model_dump(exclude={"password"})
    # Stored lowercase so the unique constraint ignores capitals
    fields["email"] = fields["email"].lower()
    fields["user_name"] = fields["user_name"].lower()

    user = User(**fields, password_hash=security.hash_password(data.password))
    db.add(user)
    try:
        db.commit()
    except IntegrityError as error:
        # The unique constraints decide, so two simultaneous sign-ups can't both win
        db.rollback()
        raise AccountExists from error
    return user


def create_confirmation_code(db: Session, email: str, config: AuthConfig) -> str | None:
    """Returns a new code to email, or None if nothing should be sent."""
    user = db.scalar(
        select(User).where(User.email == email.lower()).with_for_update()
    )
    if user is None or not user.is_active or user.email_confirmed_at:
        return None

    now = datetime.now(UTC)
    record = db.get(EmailConfirmationCode, user.id)
    if record and now - _aware(record.sent_at) < config.email_code_resend_interval:
        return None
    if record is None:
        record = EmailConfirmationCode(user_id=user.id)
        db.add(record)

    length = config.email_code_length
    code = f"{secrets.randbelow(10**length):0{length}d}"
    record.code_hash = security.hash_token(code)
    record.attempts = 0
    record.sent_at = now
    record.expires_at = now + config.email_code_lifetime
    db.commit()
    return code


def confirm_email(db: Session, email: str, code: str, config: AuthConfig) -> None:
    # Every failure raises the same error, so it doesn't reveal which accounts exist
    user = db.scalar(
        select(User).where(User.email == email.lower()).with_for_update()
    )
    record = db.get(EmailConfirmationCode, user.id) if user else None
    if (
        record is None
        or _aware(record.expires_at) <= datetime.now(UTC)
        or record.attempts >= config.email_code_max_attempts
    ):
        raise InvalidCode

    if not secrets.compare_digest(record.code_hash, security.hash_token(code)):
        record.attempts += 1
        db.commit()
        raise InvalidCode

    user.email_confirmed_at = datetime.now(UTC)
    db.delete(record)
    db.commit()


def login(db: Session, email: str, password: str, config: AuthConfig) -> TokenResponse:
    user = db.scalar(select(User).where(User.email == email.lower()))
    password_ok = security.verify_password(password, user.password_hash if user else None)
    if not password_ok or not user.is_active:
        raise InvalidCredentials
    # Only reported once the password is right, so it reveals nothing to strangers
    if config.require_email_confirmation and user.email_confirmed_at is None:
        raise EmailNotConfirmed

    return _issue_tokens(db, user, uuid.uuid4(), config)


def refresh(db: Session, refresh_token: str, config: AuthConfig) -> TokenResponse:
    found = _lock_token(db, refresh_token)
    if found is None:
        raise InvalidRefreshToken
    token, user = found

    now = datetime.now(UTC)
    if token.revoked_at or _aware(token.expires_at) <= now or not user.is_active:
        raise InvalidRefreshToken

    if token.replaced_at is None:
        token.replaced_at = now
    elif now - _aware(token.replaced_at) > config.refresh_token_reuse_interval:
        # An old token came back, so someone may have copied it: end the session
        _revoke_session(db, token.session_id)
        db.commit()
        raise InvalidRefreshToken

    return _issue_tokens(db, user, token.session_id, config)


def logout(db: Session, refresh_token: str) -> None:
    # Unknown tokens are ignored: either way the caller ends up signed out
    found = _lock_token(db, refresh_token)
    if found:
        _revoke_session(db, found[0].session_id)
        db.commit()


def _lock_token(db: Session, refresh_token: str) -> tuple[RefreshToken, User] | None:
    query = select(RefreshToken).where(
        RefreshToken.token_hash == security.hash_token(refresh_token)
    )
    token = db.scalar(query)
    if token is None:
        return None
    # Lock the user row so a refresh and a logout can't overlap, then re-read the
    # token in case it changed while we waited
    user = db.scalar(select(User).where(User.id == token.user_id).with_for_update())
    db.refresh(token)
    return token, user


def _revoke_session(db: Session, session_id: uuid.UUID) -> None:
    db.execute(
        update(RefreshToken)
        .where(RefreshToken.session_id == session_id, RefreshToken.revoked_at.is_(None))
        .values(revoked_at=datetime.now(UTC))
    )


def _aware(value: datetime) -> datetime:
    # SQLite (used by the tests) drops the timezone; stored times are always UTC
    return value if value.tzinfo else value.replace(tzinfo=UTC)


def _issue_tokens(
    db: Session, user: User, session_id: uuid.UUID, config: AuthConfig
) -> TokenResponse:
    refresh_token = security.create_refresh_token()
    db.add(
        RefreshToken(
            user_id=user.id,
            session_id=session_id,
            token_hash=security.hash_token(refresh_token),
            expires_at=datetime.now(UTC) + config.refresh_token_lifetime,
        )
    )
    db.commit()

    return TokenResponse(
        access_token=security.create_access_token(user.id, user.email, config),
        refresh_token=refresh_token,
        expires_in=int(config.access_token_lifetime.total_seconds()),
        user=UserResponse.model_validate(user),
    )
