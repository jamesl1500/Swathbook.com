# Tests run against in-memory SQLite with throwaway keys, so they need no .env
import os

from cryptography.hazmat.primitives import serialization
from cryptography.hazmat.primitives.asymmetric import ec

_key = ec.generate_private_key(ec.SECP256R1())

# Set before the app is imported. These override any real .env values.
os.environ.update(
    DATABASE_ENV="test",
    DATABASE_DRIVER="postgresql+psycopg",
    DATABASE_USER="test",
    DATABASE_PASSWORD="test",
    DATABASE_NAME="test",
    DATABASE_HOST="127.0.0.1",
    DATABASE_PORT="1",
    AUTH_REQUIRE_EMAIL_CONFIRMATION="true",
    # Empty so tests can never send real email, whatever .env says
    RESEND_API_KEY="",
    AUTH_JWT_PRIVATE_KEY=_key.private_bytes(
        serialization.Encoding.PEM,
        serialization.PrivateFormat.PKCS8,
        serialization.NoEncryption(),
    ).decode(),
    AUTH_JWT_PUBLIC_KEY=_key.public_key()
    .public_bytes(
        serialization.Encoding.PEM, serialization.PublicFormat.SubjectPublicKeyInfo
    )
    .decode(),
)
