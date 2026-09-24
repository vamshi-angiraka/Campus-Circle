# Authentication

Single canonical `users` table — mobile+OTP and any future email/password
auth both map to the same account, never separate user records.

MVP flow: mobile number → OTP (dev provider logs the code; a real SMS
provider must be plugged into `ProductionOTPProvider` before production use)
→ JWT access token → account-creation/college-verification steps.

Passwords, when used, are hashed with Argon2 (`src/core/security.py`) —
never stored or logged in plaintext. `login_sessions.token_hash` stores a
hash, never a raw token.
