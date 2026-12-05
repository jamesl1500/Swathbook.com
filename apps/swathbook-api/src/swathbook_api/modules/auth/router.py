# /auth endpoints
from typing import Annotated

from fastapi import (
    APIRouter,
    BackgroundTasks,
    Depends,
    HTTPException,
    Request,
    status,
)
from sqlalchemy.orm import Session

from swathbook_api.config.auth import AuthConfig, get_auth_config
from swathbook_api.core import email
from swathbook_api.core.database import get_db
from swathbook_api.core.rate_limit import limiter
from swathbook_api.modules.auth import service
from swathbook_api.modules.auth.schemas import (
    ConfirmEmailRequest,
    LoginRequest,
    RefreshTokenRequest,
    RegisterRequest,
    ResendConfirmationRequest,
    TokenResponse,
)
from swathbook_api.modules.users.schemas import UserResponse

router = APIRouter(prefix="/auth", tags=["auth"])

Database = Annotated[Session, Depends(get_db)]
Settings = Annotated[AuthConfig, Depends(get_auth_config)]


@router.post("/register", response_model=UserResponse, status_code=status.HTTP_201_CREATED)
@limiter.limit("30/5 minutes")
def register(
    request: Request,
    data: RegisterRequest,
    db: Database,
    config: Settings,
    background: BackgroundTasks,
):
    try:
        user = service.register(db, data)
    except service.AccountExists:
        raise HTTPException(
            status.HTTP_409_CONFLICT, "That email or username is already in use."
        ) from None
    _send_code(db, user.email, config, background)
    return user


def _send_code(
    db: Session, address: str, config: AuthConfig, background: BackgroundTasks
) -> None:
    code = service.create_confirmation_code(db, address, config)
    if code:
        # Sent after the response, so timing doesn't show whether the account exists
        background.add_task(email.send_confirmation_code, address.lower(), code, config)


@router.post("/confirm", status_code=status.HTTP_204_NO_CONTENT)
@limiter.limit("30/5 minutes")
def confirm(request: Request, data: ConfirmEmailRequest, db: Database, config: Settings):
    try:
        service.confirm_email(db, data.email, data.code, config)
    except service.InvalidCode:
        raise HTTPException(
            status.HTTP_400_BAD_REQUEST, "That code is wrong or has expired."
        ) from None


@router.post("/resend-confirmation", status_code=status.HTTP_202_ACCEPTED)
@limiter.limit("5/5 minutes")
def resend_confirmation(
    request: Request,
    data: ResendConfirmationRequest,
    db: Database,
    config: Settings,
    background: BackgroundTasks,
):
    # Same answer whether or not the account exists
    _send_code(db, data.email, config, background)


@router.post("/login", response_model=TokenResponse)
@limiter.limit("30/5 minutes")
def login(request: Request, data: LoginRequest, db: Database, config: Settings):
    try:
        return service.login(db, data.email, data.password, config)
    except service.InvalidCredentials:
        raise HTTPException(
            status.HTTP_401_UNAUTHORIZED, "Wrong email or password."
        ) from None
    except service.EmailNotConfirmed:
        raise HTTPException(
            status.HTTP_403_FORBIDDEN, "Confirm your email before signing in."
        ) from None


@router.post("/refresh", response_model=TokenResponse)
@limiter.limit("150/5 minutes")
def refresh(request: Request, data: RefreshTokenRequest, db: Database, config: Settings):
    try:
        return service.refresh(db, data.refresh_token, config)
    except service.InvalidRefreshToken:
        raise HTTPException(
            status.HTTP_401_UNAUTHORIZED, "Your session has ended. Sign in again."
        ) from None


@router.post("/logout", status_code=status.HTTP_204_NO_CONTENT)
@limiter.limit("150/5 minutes")
def logout(request: Request, data: RefreshTokenRequest, db: Database):
    service.logout(db, data.refresh_token)
