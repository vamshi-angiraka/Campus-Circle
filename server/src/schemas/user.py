import uuid
from typing import Optional

from pydantic import BaseModel, ConfigDict, Field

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
    email: Optional[str] = None
    profile_image_url: Optional[str] = None
    college: Optional[CollegeOut] = None
    department: Optional[DepartmentBrief] = None
    year_of_study: Optional[int] = None
    bio: Optional[str] = None
    verification_status: str
    is_verified: bool
    is_admin: bool


class UserProfileUpdateRequest(BaseModel):
    full_name: Optional[str] = Field(default=None, min_length=1, max_length=150)
    email: Optional[str] = Field(default=None, min_length=1, max_length=255)
    profile_image_url: Optional[str] = None
    year_of_study: Optional[int] = Field(default=None, ge=1, le=8)
    bio: Optional[str] = Field(default=None, max_length=500)


class NotificationPreferencesOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    email_notifications: bool = True
    message_notifications: bool = True
    offer_notifications: bool = True
    social_notifications: bool = True
    marketing_notifications: bool = False


class NotificationPreferencesUpdateRequest(BaseModel):
    email_notifications: Optional[bool] = None
    message_notifications: Optional[bool] = None
    offer_notifications: Optional[bool] = None
    social_notifications: Optional[bool] = None
    marketing_notifications: Optional[bool] = None
