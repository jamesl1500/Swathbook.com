# What the auth endpoints accept and return
from typing import Annotated

from pydantic import BaseModel, EmailStr, Field, field_validator

from swathbook_api.modules.users.enums import UserType
from swathbook_api.modules.users.schemas import UserCreate, UserResponse

# Keep these limits in step with AuthConfig
Password = Annotated[str, Field(min_length=8, max_length=72)]


class RegisterRequest(UserCreate):
    password: Password

    @field_validator("password")
    @classmethod
    def fits_bcrypt(cls, value: str) -> str:
        if len(value.encode()) > 72:
            raise ValueError("must be at most 72 bytes")
        return value

    # Anyone can call register, so it must never create an admin
    @field_validator("user_type")
    @classmethod
    def no_self_made_admins(cls, value: UserType) -> UserType:
        if value == UserType.ADMIN:
            raise ValueError("cannot register as admin")
        return value


class LoginRequest(BaseModel):
    email: EmailStr
    password: Annotated[str, Field(min_length=1, max_length=1024)]


class RefreshTokenRequest(BaseModel):
    refresh_token: Annotated[str, Field(min_length=1, max_length=256)]


class ConfirmEmailRequest(BaseModel):
    email: EmailStr
    code: Annotated[str, Field(pattern=r"^[0-9]{8}$")]


class ResendConfirmationRequest(BaseModel):
    email: EmailStr


class TokenResponse(BaseModel):
    access_token: str
    refresh_token: str
    token_type: str = "bearer"
    expires_in: int  # seconds until the access token expires
    user: UserResponse
