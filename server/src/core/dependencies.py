"""
Shared FastAPI dependencies: current-user resolution and authorization guards.
The backend is authoritative for authorization — the frontend's claims
(e.g. a submitted seller_id) are never trusted on their own.
"""
from typing import Annotated

from fastapi import Depends, Header
from sqlalchemy.orm import Session

from src.core.database import get_db
from src.core.exceptions import UnauthorizedError
from src.core.security import decode_access_token
from src.models.user import User

DbSession = Annotated[Session, Depends(get_db)]


def get_current_user(
    db: DbSession,
    authorization: Annotated[str | None, Header()] = None,
) -> User:
    if not authorization or not authorization.lower().startswith("bearer "):
        raise UnauthorizedError("Missing or malformed Authorization header")
    token = authorization.split(" ", 1)[1]
    payload = decode_access_token(token)
    if not payload or "sub" not in payload:
        raise UnauthorizedError("Invalid or expired token")
    user = db.get(User, payload["sub"])
    if user is None or not user.is_active:
        raise UnauthorizedError("Account is inactive or does not exist")
    return user


CurrentUser = Annotated[User, Depends(get_current_user)]


def require_admin(user: CurrentUser) -> User:
    from src.core.exceptions import ForbiddenError
    if not user.is_admin:
        raise ForbiddenError("Administrator privileges required")
    return user
