# Auth Configuration Settings for Swathbook API
#
# The API is the auth provider: it checks passwords, issues tokens and verifies
# them. Defaults mirror what swathbook-web gets from Supabase today
# (supabase/config.toml and src/libs/validation/auth.ts), so moving the frontend
# over doesn't change how signing in behaves.

# apps/swathbook-api/.env — real environment variables still win over the file
import os
from datetime import timedelta
from functools import lru_cache
from pathlib import Path

from dotenv import load_dotenv

PROJECT_ROOT = Path(__file__).resolve().parents[3]
load_dotenv(PROJECT_ROOT / ".env")


def _require(name: str) -> str:
    value = os.getenv(name)
    if not value:
        raise RuntimeError(f"Missing required environment variable: {name}")
    return value


def _require_pem(name: str) -> str:
    # .env files and some secret stores keep a PEM key on one line with "\n"
    return _require(name).replace("\\n", "\n")


class AuthConfig:
    def __init__(self):
        # Access tokens: short-lived signed JWTs sent as "Authorization: Bearer".
        # ES256 means other services only ever need the public key.
        self.jwt_algorithm = "ES256"
        self.jwt_private_key = _require_pem("AUTH_JWT_PRIVATE_KEY")
        self.jwt_public_key = _require_pem("AUTH_JWT_PUBLIC_KEY")
        self.jwt_issuer = os.getenv("AUTH_JWT_ISSUER", "http://localhost:8000")
        self.jwt_audience = "swathbook"
        self.jwt_leeway_seconds = 10
        self.access_token_lifetime = timedelta(hours=1)

        # Refresh tokens: random strings stored hashed, replaced on every use
        self.refresh_token_lifetime = timedelta(days=30)
        # Lets parallel requests reuse a just-replaced token without signing out
        self.refresh_token_reuse_interval = timedelta(seconds=10)

        # Passwords (same limits as the web forms; 72 is also bcrypt's byte limit)
        self.password_min_length = 8
        self.password_max_length = 72

        # Email confirmation, sign-in codes and password reset
        # Set to "false" only for local development, until emails are sent
        self.require_email_confirmation = (
            os.getenv("AUTH_REQUIRE_EMAIL_CONFIRMATION", "true").lower() != "false"
        )
        self.email_code_length = 8
        self.email_code_lifetime = timedelta(hours=1)

        # Guessing limits: tries per code, and the wait before sending another
        self.email_code_max_attempts = 5
        self.email_code_resend_interval = timedelta(seconds=60)

        # Sending through Resend. Without a key, development logs the email instead.
        self.resend_api_key = os.getenv("RESEND_API_KEY", "")
        self.email_from = os.getenv("EMAIL_FROM", "Swathbook <bookings@swathbook.com>")
        self.log_unsent_emails = os.getenv("DATABASE_ENV") != "production"

        # Where links in auth emails point (the web app, not the API)
        self.site_url = os.getenv("SITE_URL", "http://localhost:3000").rstrip("/")

        # Browser origins allowed to call the API (comma separated)
        origins = os.getenv("CORS_ALLOWED_ORIGINS", self.site_url)
        self.cors_allowed_origins = [
            origin.strip().rstrip("/") for origin in origins.split(",") if origin.strip()
        ]
        self.cors_allowed_headers = ["Authorization", "Content-Type"]


@lru_cache
def get_auth_config() -> AuthConfig:
    return AuthConfig()
