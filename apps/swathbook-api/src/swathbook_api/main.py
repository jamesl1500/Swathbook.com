from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from slowapi import _rate_limit_exceeded_handler
from slowapi.errors import RateLimitExceeded

from swathbook_api.config.auth import get_auth_config
from swathbook_api.core.rate_limit import limiter
from swathbook_api.modules.auth.router import router as auth_router

auth_config = get_auth_config()

app = FastAPI()

app.state.limiter = limiter
app.add_exception_handler(RateLimitExceeded, _rate_limit_exceeded_handler)
app.add_middleware(
    CORSMiddleware,
    allow_origins=auth_config.cors_allowed_origins,
    allow_methods=["GET", "POST", "PATCH", "DELETE"],
    allow_headers=auth_config.cors_allowed_headers,
)
app.include_router(auth_router)


@app.get('/')
def read_root():
    return {"message": "Welcome to the Swathbook API!"}
