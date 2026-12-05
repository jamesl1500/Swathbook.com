# Database Core Configuration
from collections.abc import Iterator

from sqlalchemy import create_engine
from sqlalchemy.orm import DeclarativeBase, Session, sessionmaker

from swathbook_api.config.config import Config

# Import config
config = Config()

# Get the database connection string
database_url = config.get_database_url()

# Create the SQLAlchemy engine and session
engine = create_engine(database_url)
SessionLocal = sessionmaker(autoflush=False, bind=engine)


# Base class for all models (SQLAlchemy 2.x typed style)
class Base(DeclarativeBase):
    pass


# FastAPI dependency: one session per request, always closed afterwards
def get_db() -> Iterator[Session]:
    with SessionLocal() as session:
        yield session
