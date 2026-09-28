"""Admin-only access to verification evidence. The college-ID image is private:
it is served through this authenticated endpoint and never through a public URL."""
import uuid
from typing import Annotated

from fastapi import APIRouter, Depends, Request, Response
from sqlalchemy import select

from src.core.dependencies import AdminUser, DbSession
from src.core.exceptions import NotFoundError
from src.models.user import User
from src.services.audit_service import log_event
from src.services.storage.base import StorageService
from src.services.storage.factory import get_storage_service

router = APIRouter(prefix="/admin/verification", tags=["admin"])

Storage = Annotated[StorageService, Depends(get_storage_service)]


@router.get("/users/{user_id}/college-id")
def download_college_id(
    user_id: uuid.UUID, admin: AdminUser, db: DbSession, storage: Storage, request: Request
) -> Response:
    target = db.execute(select(User).where(User.id == user_id)).scalar_one_or_none()
    if target is None or not target.college_id_card_storage_key:
        raise NotFoundError("No college ID on file for this user")
    try:
        content = storage.download(storage_key=target.college_id_card_storage_key)
    except FileNotFoundError:
        raise NotFoundError("No college ID on file for this user")
    log_event(db, "COLLEGE_ID_VIEWED", request=request, user_id=admin.id,
              entity_type="user", entity_id=target.id)
    db.commit()
    return Response(
        content=content,
        media_type="image/jpeg",
        headers={"Cache-Control": "no-store", "Content-Disposition": 'inline; filename="college-id.jpg"'},
    )
