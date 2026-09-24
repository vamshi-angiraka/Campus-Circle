"""
Mobile + OTP authentication routes — the primary MVP onboarding flow.
Maps to the single canonical `users` table (see src/models/user.py);
email/password is not exposed in the current phase.
"""
from fastapi import APIRouter, status

from src.core.dependencies import DbSession
from src.core.exceptions import UnauthorizedError
from src.core.security import create_access_token
from src.models.user import User
from src.schemas.auth import SendOTPRequest, TokenResponse, VerifyOTPRequest
from src.services.otp_service import generate_and_send_otp, verify_otp

router = APIRouter(prefix="/auth", tags=["auth"])


@router.post("/send-otp", status_code=status.HTTP_204_NO_CONTENT)
def send_otp(payload: SendOTPRequest) -> None:
    generate_and_send_otp(payload.phone)


@router.post("/verify-otp", response_model=TokenResponse)
def verify_otp_route(payload: VerifyOTPRequest, db: DbSession) -> TokenResponse:
    if not verify_otp(payload.phone, payload.otp_code):
        raise UnauthorizedError("Invalid or expired OTP")

    user = db.query(User).filter_by(phone=payload.phone).first()
    if user is None:
        # First-time verification: create a minimal account.
        # Full account details (name, hall ticket, college) are completed
        # in the account-creation step per the documented onboarding flow.
        user = User(full_name="", username=f"student_{payload.phone[-6:]}", phone=payload.phone)
        db.add(user)
        db.commit()
        db.refresh(user)

    token = create_access_token(subject=str(user.id))
    return TokenResponse(access_token=token)
