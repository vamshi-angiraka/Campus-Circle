"""
OTP send/verify service, backed by a swappable provider abstraction.
OTP codes are never stored in plaintext permanently — only a hash plus
expiry is kept, in the same spirit as login_sessions.token_hash.
"""
import hashlib
import random
from abc import ABC, abstractmethod
from datetime import datetime, timedelta, timezone

from src.core.config import settings


class OTPProvider(ABC):
    @abstractmethod
    def send(self, phone: str, code: str) -> None:
        raise NotImplementedError


class DevelopmentOTPProvider(OTPProvider):
    """Logs the OTP instead of sending a real SMS. Never used in production."""
    def send(self, phone: str, code: str) -> None:
        from src.core.logging import get_logger
        get_logger("otp.dev").info("Development OTP for %s generated (not sent via SMS).", phone)


class ProductionOTPProvider(OTPProvider):
    """Placeholder for a real SMS gateway integration (e.g. Twilio, MSG91).
    Intentionally not configured — plug in real credentials via environment
    variables before enabling this provider in production."""
    def send(self, phone: str, code: str) -> None:
        raise NotImplementedError(
            "ProductionOTPProvider is not configured. Provide a real SMS gateway "
            "integration before using this provider."
        )


# In-memory store as a development placeholder. Swap for a Redis-backed or
# database-backed store before production use — this does not survive restarts
# and is not safe for multi-process deployments.
_otp_store: dict[str, tuple[str, datetime, int]] = {}


def _hash_code(code: str) -> str:
    return hashlib.sha256(code.encode()).hexdigest()


def get_provider() -> OTPProvider:
    return DevelopmentOTPProvider() if settings.APP_ENV != "production" else ProductionOTPProvider()


def generate_and_send_otp(phone: str) -> None:
    code = f"{random.randint(0, 999999):06d}"
    expires_at = datetime.now(timezone.utc) + timedelta(seconds=settings.OTP_EXPIRY_SECONDS)
    _otp_store[phone] = (_hash_code(code), expires_at, 0)
    get_provider().send(phone, code)


def verify_otp(phone: str, code: str) -> bool:
    entry = _otp_store.get(phone)
    if entry is None:
        return False
    code_hash, expires_at, attempts = entry
    if attempts >= settings.OTP_MAX_ATTEMPTS:
        return False
    if datetime.now(timezone.utc) > expires_at:
        del _otp_store[phone]
        return False
    if _hash_code(code) != code_hash:
        _otp_store[phone] = (code_hash, expires_at, attempts + 1)
        return False
    del _otp_store[phone]
    return True
