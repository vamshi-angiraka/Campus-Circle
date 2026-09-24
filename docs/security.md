# Security

- Argon2 password hashing; JWT access tokens (`python-jose`)
- Ownership checked server-side on every mutating request — a client-supplied
  `seller_id` etc. is never trusted alone
- File upload validation: content-type, size, generated storage key (never the
  raw client filename)
- CORS restricted via `CORS_ORIGINS` env var — never `*` in production
- No secrets committed; `.env` is git-ignored, `.env.example` has placeholders only
- `audit_logs` / logging never record passwords, OTPs, or raw tokens
