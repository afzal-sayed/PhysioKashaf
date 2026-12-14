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

## Neon project

- Org `org-divine-rain-34704876`, project `shiny-moon-53021116`, branch `br-red-term-biw7p889` (the default `production` branch).
- `.neon` (git-ignored) links this folder to that branch. The branch connection string is in `.env` as `NEON_DATABASE_URL`; the app still uses the local `DATABASE_URL`.
- The Neon MCP server is configured in `.mcp.json` (OAuth, no key stored). Skills `neon` and `neon-postgres` are in `.claude/skills/`.
- Before pointing the app at Neon, create a dev branch (`neon checkout dev --create`) instead of writing to `production`.
