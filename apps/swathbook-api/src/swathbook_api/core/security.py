# Password hashing and token creation
import hashlib
import secrets
import uuid
from datetime import UTC, datetime

import bcrypt
import jwt

from swathbook_api.config.auth import AuthConfig


def hash_password(password: str) -> str:
    return bcrypt.hashpw(password.encode(), bcrypt.gensalt()).decode()


# Checked when there's no real hash, so unknown emails take as long as wrong passwords
_DUMMY_HASH = hash_password(secrets.token_urlsafe(16))


def verify_password(password: str, password_hash: str | None) -> bool:
    encoded = password.encode()
    # bcrypt rejects more than 72 bytes, and no stored password can be longer
    if len(encoded) > 72:
        return False
    matches = bcrypt.checkpw(encoded, (password_hash or _DUMMY_HASH).encode())
    return matches and password_hash is not None


def create_access_token(user_id: uuid.UUID, email: str, config: AuthConfig) -> str:
    now = datetime.now(UTC)
    claims = {
        "sub": str(user_id),
        "email": email,
        "iss": config.jwt_issuer,
        "aud": config.jwt_audience,
        "iat": now,
        "exp": now + config.access_token_lifetime,
    }
    return jwt.encode(claims, config.jwt_private_key, algorithm=config.jwt_algorithm)


def create_refresh_token() -> str:
    return secrets.token_urlsafe(32)


def hash_token(token: str) -> str:
    return hashlib.sha256(token.encode()).hexdigest()
