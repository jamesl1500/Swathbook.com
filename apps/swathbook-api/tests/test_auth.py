from datetime import UTC, datetime, timedelta

import jwt
import pytest
from fastapi.testclient import TestClient
from sqlalchemy import create_engine, select
from sqlalchemy.orm import Session
from sqlalchemy.pool import StaticPool

from swathbook_api.config.auth import get_auth_config
from swathbook_api.core import email
from swathbook_api.core.database import Base, get_db
from swathbook_api.core.rate_limit import limiter
from swathbook_api.main import app
from swathbook_api.modules.auth.model import EmailConfirmationCode, RefreshToken
from swathbook_api.modules.users.model import User

NEW_USER = {
    "first_name": "Dana",
    "last_name": "Field",
    "user_name": "DanaF",
    "email": "Dana@Example.com",
    "phone_number": "+1 555-123-4567",
    "user_type": "business_owner",
    "password": "correct horse",
}
LOGIN = {"email": "dana@example.com", "password": "correct horse"}


@pytest.fixture
def db():
    engine = create_engine(
        "sqlite://", connect_args={"check_same_thread": False}, poolclass=StaticPool
    )
    Base.metadata.create_all(engine)
    with Session(engine) as session:
        yield session


@pytest.fixture
def client(db):
    app.dependency_overrides[get_db] = lambda: db
    limiter.reset()
    yield TestClient(app)
    app.dependency_overrides.clear()


def confirm(db):
    db.scalar(select(User)).email_confirmed_at = datetime.now(UTC)
    db.commit()


def test_register_hashes_the_password_and_hides_it(client, db):
    response = client.post("/auth/register", json=NEW_USER)

    assert response.status_code == 201
    assert response.json()["email"] == "dana@example.com"
    assert not {"password", "password_hash"} & response.json().keys()
    assert db.scalar(select(User)).password_hash.startswith("$2b$")


def test_duplicate_email_is_rejected(client):
    client.post("/auth/register", json=NEW_USER)
    again = {**NEW_USER, "user_name": "other", "email": "DANA@example.com"}

    assert client.post("/auth/register", json=again).status_code == 409


@pytest.mark.parametrize(
    "change", [{"user_type": "admin"}, {"password": "short"}, {"password": "é" * 40}]
)
def test_register_rejects_bad_input(client, change):
    assert client.post("/auth/register", json={**NEW_USER, **change}).status_code == 422


def test_login_needs_a_confirmed_email(client):
    client.post("/auth/register", json=NEW_USER)

    assert client.post("/auth/login", json=LOGIN).status_code == 403


def test_login_returns_verifiable_tokens(client, db):
    user_id = client.post("/auth/register", json=NEW_USER).json()["id"]
    confirm(db)

    body = client.post("/auth/login", json=LOGIN).json()

    config = get_auth_config()
    claims = jwt.decode(
        body["access_token"],
        config.jwt_public_key,
        algorithms=[config.jwt_algorithm],
        audience=config.jwt_audience,
        issuer=config.jwt_issuer,
    )
    assert claims["sub"] == user_id
    assert db.scalar(select(RefreshToken)).token_hash != body["refresh_token"]


@pytest.mark.parametrize(
    "attempt",
    [
        {**LOGIN, "password": "wrong password"},
        {**LOGIN, "email": "nobody@example.com"},
        {**LOGIN, "password": "x" * 100},
    ],
)
def test_wrong_credentials_look_the_same(client, db, attempt):
    client.post("/auth/register", json=NEW_USER)
    confirm(db)

    response = client.post("/auth/login", json=attempt)

    assert response.status_code == 401
    assert response.json() == {"detail": "Wrong email or password."}


def test_inactive_users_cannot_sign_in(client, db):
    client.post("/auth/register", json=NEW_USER)
    confirm(db)
    db.scalar(select(User)).is_active = False
    db.commit()

    assert client.post("/auth/login", json=LOGIN).status_code == 401


def test_login_is_rate_limited(client):
    statuses = [client.post("/auth/login", json=LOGIN).status_code for _ in range(31)]

    assert statuses[-1] == 429


def sign_in(client, db):
    client.post("/auth/register", json=NEW_USER)
    confirm(db)
    return client.post("/auth/login", json=LOGIN).json()["refresh_token"]


def refresh(client, token):
    return client.post("/auth/refresh", json={"refresh_token": token})


def age_replaced_tokens(db):
    for token in db.scalars(select(RefreshToken)):
        if token.replaced_at:
            token.replaced_at = datetime.now(UTC) - timedelta(minutes=1)
    db.commit()


def test_refresh_rotates_the_token(client, db):
    first = sign_in(client, db)

    response = refresh(client, first)

    assert response.status_code == 200
    assert response.json()["refresh_token"] != first
    assert refresh(client, response.json()["refresh_token"]).status_code == 200


def test_just_replaced_token_still_works(client, db):
    first = sign_in(client, db)
    refresh(client, first)

    assert refresh(client, first).status_code == 200


def test_replaying_an_old_token_ends_the_session(client, db):
    first = sign_in(client, db)
    second = refresh(client, first).json()["refresh_token"]
    age_replaced_tokens(db)

    assert refresh(client, first).status_code == 401
    assert refresh(client, second).status_code == 401


def test_logout_ends_this_session_only(client, db):
    first = sign_in(client, db)
    other_device = client.post("/auth/login", json=LOGIN).json()["refresh_token"]
    second = refresh(client, first).json()["refresh_token"]

    assert client.post("/auth/logout", json={"refresh_token": second}).status_code == 204
    # Including the just-replaced token, despite the reuse window
    assert refresh(client, first).status_code == 401
    assert refresh(client, second).status_code == 401
    assert refresh(client, other_device).status_code == 200


def test_expired_unknown_and_inactive_are_rejected(client, db):
    token = sign_in(client, db)
    assert refresh(client, "nonsense").status_code == 401

    db.scalar(select(User)).is_active = False
    db.commit()
    assert refresh(client, token).status_code == 401

    db.scalar(select(User)).is_active = True
    db.scalar(select(RefreshToken)).expires_at = datetime.now(UTC) - timedelta(seconds=1)
    db.commit()
    assert refresh(client, token).status_code == 401


def test_logout_with_an_unknown_token_succeeds(client):
    assert client.post("/auth/logout", json={"refresh_token": "nope"}).status_code == 204


@pytest.fixture
def sent(monkeypatch):
    codes = []
    monkeypatch.setattr(
        email, "send_confirmation_code", lambda to, code, config: codes.append(code)
    )
    return codes


def confirm_with(client, code, address="dana@example.com"):
    return client.post("/auth/confirm", json={"email": address, "code": code})


def wrong(code):
    return f"{(int(code) + 1) % 10**8:08d}"


def test_emailed_code_confirms_the_account_once(client, sent):
    client.post("/auth/register", json=NEW_USER)

    assert confirm_with(client, sent[0]).status_code == 204
    assert client.post("/auth/login", json=LOGIN).status_code == 200
    assert confirm_with(client, sent[0]).status_code == 400


def test_code_stops_working_after_five_wrong_tries(client, sent):
    client.post("/auth/register", json=NEW_USER)
    for _ in range(5):
        assert confirm_with(client, wrong(sent[0])).status_code == 400

    assert confirm_with(client, sent[0]).status_code == 400


def test_expired_code_and_unknown_email_are_rejected(client, db, sent):
    client.post("/auth/register", json=NEW_USER)
    assert confirm_with(client, sent[0], "nobody@example.com").status_code == 400

    db.scalar(select(EmailConfirmationCode)).expires_at = datetime.now(UTC)
    db.commit()
    assert confirm_with(client, sent[0]).status_code == 400


def test_resend_waits_then_replaces_the_code(client, db, sent):
    client.post("/auth/register", json=NEW_USER)
    body = {"email": "dana@example.com"}

    assert client.post("/auth/resend-confirmation", json=body).status_code == 202
    assert len(sent) == 1  # too soon

    db.scalar(select(EmailConfirmationCode)).sent_at -= timedelta(minutes=2)
    db.commit()
    client.post("/auth/resend-confirmation", json=body)
    assert len(sent) == 2
    assert confirm_with(client, sent[1]).status_code == 204


def test_resend_for_an_unknown_email_sends_nothing(client, sent):
    body = {"email": "nobody@example.com"}

    assert client.post("/auth/resend-confirmation", json=body).status_code == 202
    assert sent == []
