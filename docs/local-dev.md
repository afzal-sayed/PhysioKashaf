# Local development setup

## PostgreSQL (local)

| Setting  | Value |
|----------|-------|
| Version  | PostgreSQL 17 (Windows install via winget) |
| Host     | localhost |
| Port     | 5432 |
| User     | `postgres` |
| Password | stored in `.env` only (`DATABASE_URL`); ask the project owner. Never commit it. |
| Database | `physio` |

Connection string shape: `postgresql://postgres:<password>@localhost:5432/physio`

`.env` is git-ignored. `.env.example` holds placeholders only.

## Neon (hosted, planned)

Use a Neon project for staging and CI. Put its connection string in `.env` as `DATABASE_URL` and in CI as a repository secret. Do not paste it into docs or code.

## Rules

- No real patient data in any database used for development or tests.
