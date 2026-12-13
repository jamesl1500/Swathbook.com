# User schemas for the Swathbook API project
#
# Schemas describe what the API accepts and returns. Each one is shaped for a
# single job, so a client can only send the fields it is allowed to set.
from datetime import datetime
from typing import Annotated
from uuid import UUID

from pydantic import BaseModel, ConfigDict, EmailStr, Field, field_validator

from swathbook_api.modules.users.enums import UserType

# Field rules, defined once and reused by every schema below.
# max_length values match the String(n) sizes in model.py.
FirstName = Annotated[
    str, Field(min_length=1, max_length=100, description="First name of the user")
]
LastName = Annotated[
    str, Field(min_length=1, max_length=100, description="Last name of the user")
]
UserName = Annotated[
    str, Field(min_length=3, max_length=50, description="Unique username of the user")
]
Email = Annotated[
    EmailStr, Field(max_length=320, description="Unique email address of the user")
]
# String, not int: keeps leading zeros and "+" country codes
PhoneNumber = Annotated[
    str,
    Field(
        pattern=r"^\+?[0-9 ()\-]{7,20}$",
        description="Phone number, e.g. +1 555-123-4567",
    ),
]
Bio = Annotated[str, Field(max_length=1000, description="Bio of the user")]


# Fields the client provides, shared by create and response
class UserBase(BaseModel):
    first_name: FirstName
    last_name: LastName
    user_name: UserName
    email: Email
    phone_number: PhoneNumber
    bio: Bio | None = None
    user_type: UserType


# POST /users: what a client sends to create a user.
# No id, is_active or timestamps: the server and database set those.
class UserCreate(UserBase):
    pass


# PATCH /users/{id}: every field is optional, so the client sends only what changes.
# Doesn't inherit UserBase, because UserBase makes fields required.
class UserUpdate(BaseModel):
    first_name: FirstName | None = None
    last_name: LastName | None = None
    user_name: UserName | None = None
    email: Email | None = None
    phone_number: PhoneNumber | None = None
    bio: Bio | None = None  # sending null clears the bio
    user_type: UserType | None = None

    # "Optional" here means "may be left out", not "may be null".
    # These columns are NOT NULL, so an explicit null is rejected.
    @field_validator(
        "first_name",
        "last_name",
        "user_name",
        "email",
        "phone_number",
        "user_type",
        mode="before",
    )
    @classmethod
    def reject_null(cls, value):
        if value is None:
            raise ValueError("cannot be null")
        return value


# What the API returns. Adds the server-set fields and reads from a User model.
class UserResponse(UserBase):
    # Lets UserResponse.model_validate(user) read attributes off the SQLAlchemy object
    model_config = ConfigDict(from_attributes=True)

    id: UUID
    is_active: bool
    created_at: datetime
    updated_at: datetime
