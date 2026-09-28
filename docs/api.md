# API (plan vs. implemented)

Base path: `/api/v1`. Documents only routes that actually exist in code —
see `server/src/routes/`.

## Implemented

| Method | Path | Auth | Notes |
|---|---|---|---|
| GET | /health | none | App + DB connectivity check |
| POST | /auth/send-otp | none | Registration OTP; DB-backed, rate-limited |
| POST | /auth/verify-otp | none | Returns a registration token (not an access token) |
| GET | /auth/register/session | registration token | Current registration progress |
| POST | /auth/register/id-card | registration token | Upload college-ID photo (multipart) |
| DELETE | /auth/register/id-card | registration token | Remove the uploaded photo |
| POST | /auth/register | registration token | Creates the account (full_name, hall_ticket_number, college_id, password, confirm_password) |
| POST | /auth/login | none | phone + password -> access token |
| POST | /auth/logout | access token | Revokes the current session |
| POST | /auth/password-reset/send-otp | none | Always returns a generic message |
| POST | /auth/password-reset/verify-otp | none | Returns a reset token |
| POST | /auth/password-reset/complete | reset token | Sets new password, revokes all sessions |
| GET | /users/me | access token | Current user's own profile (no sensitive fields) |
| GET | /admin/verification/users/{id}/college-id | admin access token | Streams the private ID image; audit-logged |
| GET | /colleges | none | Active colleges, from PostgreSQL |
| GET | /categories | none | Active categories |

## Planned (later phases, per docs/development-phases.md)

`/listings*`, `/listings/{id}/favorite`, `/favorites`, `/conversations*`,
`/reports`, `/comments`, `/follows`, `/offers`, `/notifications`, `/blocks`.
Do not treat these as implemented until the corresponding router exists under
`server/src/routes/`.
