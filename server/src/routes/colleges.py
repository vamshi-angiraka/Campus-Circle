from fastapi import APIRouter
from sqlalchemy import select

from src.core.dependencies import DbSession
from src.models.college import College
from src.schemas.college import CollegeOut

router = APIRouter(prefix="/colleges", tags=["colleges"])


@router.get("", response_model=list[CollegeOut])
def list_colleges(db: DbSession) -> list[CollegeOut]:
    colleges = db.execute(select(College).where(College.is_active.is_(True))).scalars().all()
    return colleges
