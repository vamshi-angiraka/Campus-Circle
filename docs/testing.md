# Testing

Backend tests run against a real PostgreSQL database (set `DATABASE_URL` to
a disposable `*_test` database). Verified locally:

```bash
createdb campus_circle_test
DATABASE_URL=postgresql+psycopg2://campus_circle:campus_circle@localhost:5432/campus_circle_test pytest
# 6 passed
```

Current coverage: health endpoint, colleges API, duplicate-email rejection,
self-follow rejection, category uniqueness, duplicate-favorite rejection.
Further tests (listing ownership, offer validation, conversation
authorization, file validation) are added alongside each phase's routes.
