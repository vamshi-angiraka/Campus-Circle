# API (plan vs. implemented)

Base path: `/api/v1`. Documents only routes that actually exist in code —
see `server/src/routes/`.

## Implemented (Phase 0)

| Method | Path | Notes |
|---|---|---|
| GET | /health | App + DB connectivity check |
| POST | /auth/send-otp | Development OTP provider logs the code; no real SMS yet |
| POST | /auth/verify-otp | Returns a JWT access token; creates a minimal user on first login |
| GET | /colleges | Active colleges |
| GET | /categories | Active categories |

## Planned (later phases, per docs/development-phases.md)

`/users/me`, `/verification/*`, `/listings*`, `/listings/{id}/favorite`,
`/favorites`, `/conversations*`, `/reports`, `/comments`, `/follows`,
`/offers`, `/notifications`, `/blocks`. Do not treat these as implemented
until the corresponding router exists under `server/src/routes/`.
