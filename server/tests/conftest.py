"""
Shared pytest fixtures. Tests run against a real PostgreSQL test database —
set DATABASE_URL (e.g. to a `campus_circle_test` database) before running.
"""
import pytest
from sqlalchemy.orm import Session

from src.core.database import SessionLocal, engine
from src.models import Base


@pytest.fixture(scope="session", autouse=True)
def _create_schema():
    Base.metadata.create_all(bind=engine)
    yield
    Base.metadata.drop_all(bind=engine)


@pytest.fixture
def db() -> Session:
    session = SessionLocal()
    try:
        yield session
    finally:
        session.rollback()
        session.close()
