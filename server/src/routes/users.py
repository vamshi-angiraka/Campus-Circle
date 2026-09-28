from fastapi import APIRouter, HTTPException, status
from sqlalchemy import select
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from src.core.dependencies import CurrentUser, DbSession
from src.models.notification_preference import NotificationPreference
from src.schemas.user import (
    NotificationPreferencesOut,
    NotificationPreferencesUpdateRequest,
    UserMeOut,
    UserProfileUpdateRequest,
)

router = APIRouter(prefix="/users", tags=["users"])


def get_or_create_notification_preferences(db: DbSession, user_id) -> NotificationPreference:
    preference = db.execute(
        select(NotificationPreference).where(NotificationPreference.user_id == user_id)
    ).scalar_one_or_none()
    if preference is not None:
        return preference

    preference = NotificationPreference(user_id=user_id)
    db.add(preference)
    try:
        db.flush()
    except IntegrityError:
        db.rollback()
        return db.execute(
            select(NotificationPreference).where(NotificationPreference.user_id == user_id)
        ).scalar_one()
    return preference


@router.get("/me", response_model=UserMeOut)
def read_current_user(user: CurrentUser) -> UserMeOut:
    return user


@router.patch("/me", response_model=UserMeOut)
def update_current_user(user: CurrentUser, payload: UserProfileUpdateRequest, db: DbSession) -> UserMeOut:
    if payload.full_name is not None:
        user.full_name = payload.full_name.strip()
    if payload.email is not None:
        user.email = payload.email.strip() or None
    if payload.profile_image_url is not None:
        user.profile_image_url = payload.profile_image_url.strip() or None
    if payload.year_of_study is not None:
        user.year_of_study = payload.year_of_study
    if payload.bio is not None:
        user.bio = payload.bio.strip() or None
    db.commit()
    db.refresh(user)
    return user


@router.get("/me/preferences", response_model=NotificationPreferencesOut)
def read_notification_preferences(user: CurrentUser, db: DbSession) -> NotificationPreferencesOut:
    preference = get_or_create_notification_preferences(db, user.id)
    db.commit()
    db.refresh(preference)
    return preference


@router.patch("/me/preferences", response_model=NotificationPreferencesOut)
def update_notification_preferences(
    user: CurrentUser, payload: NotificationPreferencesUpdateRequest, db: DbSession
) -> NotificationPreferencesOut:
    preference = get_or_create_notification_preferences(db, user.id)
    for field, value in payload.model_dump(exclude_none=True).items():
        setattr(preference, field, value)
    db.commit()
    db.refresh(preference)
    return preference
