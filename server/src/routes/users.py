from fastapi import APIRouter

from src.core.dependencies import CurrentUser
from src.schemas.user import UserMeOut

router = APIRouter(prefix="/users", tags=["users"])


@router.get("/me", response_model=UserMeOut)
def read_current_user(user: CurrentUser) -> UserMeOut:
    return user
