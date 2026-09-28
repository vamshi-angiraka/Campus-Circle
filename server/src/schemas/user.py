import uuid
from typing import Optional

from pydantic import BaseModel, ConfigDict

from src.schemas.college import CollegeOut


class DepartmentBrief(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: uuid.UUID
    name: str


class UserMeOut(BaseModel):
    """The signed-in user's own profile. Never includes password_hash, the hall
    ticket number or the private college-ID storage key."""
    model_config = ConfigDict(from_attributes=True)

    id: uuid.UUID
    full_name: str
    username: str
    phone: str
    profile_image_url: Optional[str] = None
    college: Optional[CollegeOut] = None
    department: Optional[DepartmentBrief] = None
    year_of_study: Optional[int] = None
    verification_status: str
    is_verified: bool
    is_admin: bool
