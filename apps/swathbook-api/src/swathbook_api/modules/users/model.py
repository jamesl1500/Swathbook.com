# User model for the Swathbook API project
#
# The model describes the database table: column types, constraints and
# server-side defaults. It is the source of truth for what is stored.
import uuid
from datetime import datetime

from sqlalchemy import DateTime, Enum, String, Text, func, true
from sqlalchemy.orm import Mapped, mapped_column

from swathbook_api.core.database import Base
from swathbook_api.modules.users.enums import UserType


class User(Base):
    __tablename__ = "users"

    # The primary key is indexed automatically, so no index=True is needed
    id: Mapped[uuid.UUID] = mapped_column(primary_key=True, default=uuid.uuid4)

    first_name: Mapped[str] = mapped_column(String(100))
    last_name: Mapped[str] = mapped_column(String(100))
    # unique=True creates a unique index, which also makes lookups by this column fast
    user_name: Mapped[str] = mapped_column(String(50), unique=True)
    email: Mapped[str] = mapped_column(String(320), unique=True)
    phone_number: Mapped[str] = mapped_column(String(20))
    # "str | None" makes the column nullable; a plain "str" is NOT NULL
    bio: Mapped[str | None] = mapped_column(Text)

    # values_callable stores "customer" rather than the member name "CUSTOMER"
    user_type: Mapped[UserType] = mapped_column(
        Enum(UserType, name="user_type", values_callable=lambda e: [m.value for m in e])
    )
    is_active: Mapped[bool] = mapped_column(server_default=true())

    # bcrypt hash. Null means the account has no password set yet.
    password_hash: Mapped[str | None] = mapped_column(String(60))
    # Null until the user proves they own the email address
    email_confirmed_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True))

    # timezone=True gives TIMESTAMPTZ; the database fills these in, not Python
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), server_default=func.now()
    )
    updated_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), server_default=func.now(), onupdate=func.now()
    )
