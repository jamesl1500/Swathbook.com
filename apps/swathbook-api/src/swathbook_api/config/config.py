# Configuration settings for the Swathbook API project
import os
from pathlib import Path

from dotenv import load_dotenv
from sqlalchemy import URL

# apps/swathbook-api/.env — real environment variables still win over the file
PROJECT_ROOT = Path(__file__).resolve().parents[3]
load_dotenv(PROJECT_ROOT / ".env")


def _require(name: str) -> str:
    value = os.getenv(name)
    if not value:
        raise RuntimeError(f"Missing required environment variable: {name}")
    return value


class Config:
    def __init__(self):
        # Database configuration from environment variables
        # DATABASE_ENV is the environment label (e.g. "sandbox"); the SQLAlchemy
        # dialect+driver is separate so the label never ends up as the URL scheme
        self.database_env = _require("DATABASE_ENV")
        self.database_driver = os.getenv("DATABASE_DRIVER", "postgresql+psycopg")
        self.database_password = _require("DATABASE_PASSWORD")
        self.database_user = _require("DATABASE_USER")
        self.database_name = _require("DATABASE_NAME")
        self.database_host = _require("DATABASE_HOST")
        self.database_port = int(_require("DATABASE_PORT"))
        # URL.create escapes special characters in the password
        self.database_url = URL.create(
            drivername=self.database_driver,
            username=self.database_user,
            password=self.database_password,
            host=self.database_host,
            port=self.database_port,
            database=self.database_name,
        )

        # Application configuration
        self.app_name = "Swathbook API"
        self.app_version = "0.1.0"
        self.app_description = "API for managing swathbook data"
        self.app_contact = {"name": "Swathbook Team", "email": "team@swathbook.com"}
        self.app_license = {"name": "MIT", "url": "https://opensource.org/licenses/MIT"}
        self.app_openapi_url = "/openapi.json"
        self.app_docs_url = "/docs"
    
    def get_database_url(self) -> URL:
        return self.database_url