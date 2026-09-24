from pydantic import BaseModel, Field


class SendOTPRequest(BaseModel):
    phone: str = Field(..., min_length=10, max_length=20)


class VerifyOTPRequest(BaseModel):
    phone: str = Field(..., min_length=10, max_length=20)
    otp_code: str = Field(..., min_length=4, max_length=8)


class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
