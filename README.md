# Physio website

Website for a physiotherapy practice in India: public site, admin content, and later booking and a patient portal.

**Current phase: 1.** Public site and admin-edited content only. There is no booking, patient login or health data yet.

Name, city, phone, WhatsApp and registration number are placeholders such as `[Practice name]` until the owner supplies real values.

## Stack

Node 22 or newer, Next.js 16.5.1, Payload 3.96.0 on PostgreSQL, TypeScript, CSS Modules, GSAP 3.15.1 (loaded lazily), Vitest, Playwright.

## Status

| Task | What | State |
| --- | --- | --- |
| 1 | Project setup, smoke tests, CI | Done |
| 2 | Content model and access rules | Done |
| 3 | Theme, layout, mobile action bar | Done |
| 4 | Motion system and Motion button | Done |
| 5 | Smooth accordion | Done |
| 6 | Home page | Done |
| 7 | Other public pages | Next |
| 8 | Enquiry form | Planned |
| 9 to 10 | SEO and launch checks | Planned |

The full plan is in [docs/superpowers/plans/2026-12-14-phase-1-public-site.md](docs/superpowers/plans/2026-12-14-phase-1-public-site.md) and the spec in [docs/spec.md](docs/spec.md).

## Run it locally

1. Install Node 22 or newer and PostgreSQL 17. Local setup notes, including database names, are in [docs/local-dev.md](docs/local-dev.md).
2. Copy the environment file and fill in the values (never commit `.env`):

   ```powershell
   Copy-Item .env.example .env
   ```

   | Variable | Meaning |
   | --- | --- |
   | `DATABASE_URL` | PostgreSQL connection string for development |
   | `TEST_DATABASE_URL` | Separate database for integration tests |
   | `PAYLOAD_SECRET` | Long random string used by Payload |

3. Install, create the placeholder content and start the site:

   ```powershell
   npm install
   npm run seed
   npm run dev
   ```

4. Open <http://localhost:3000>. The admin is at <http://localhost:3000/admin>; the first visit asks you to create the first staff user.

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` and `npm run start` | Production build and server |
| `npm run seed` | Adds invented placeholder services, FAQs, videos and images (safe to repeat) |
| `npm run lint` | ESLint |
| `npx tsc --noEmit` | Type check |
| `npm run test:int` | Integration tests (Vitest, uses `TEST_DATABASE_URL`) |
| `npm run test:e2e` | End-to-end tests in Chromium and WebKit (Playwright; seeds first) |
| `npm run generate:types` | Regenerate `src/payload-types.ts` after changing collections |
| `graphify update .` | Refresh the code knowledge graph in `graphify-out/` |

First time with Playwright: `npx playwright install chromium webkit`.

## Project layout

```
src/
  app/(site)/       public pages, layout, tokens.css, motion.css
  app/(payload)/    Payload admin and API (generated routes)
  collections/      Users, Media, Services, Posts, Videos, Faqs, Enquiries
  globals/          Practice, HomePage
  access/           access rules (deny by default)
  components/       Header, Footer, ActionBar, Media, Accordion, motion/, home/
  lib/              content getters, motion helpers, contact and video helpers
  seed/             placeholder content
tests/
  e2e/              Playwright specs
  int/              Vitest specs
design/prototype/   approved look (reference only)
docs/               spec, plan, local setup
```

## Rules the code follows

- Mobile first: designed at 360 px, nothing breaks at 320 px, touch targets 44 px or more.
- Targets: LCP 2.5 s or less, INP 200 ms or less, CLS 0.1 or less; home page under 170 KB compressed JavaScript and 800 KB total.
- Content shows without JavaScript. `prefers-reduced-motion` and the Motion button turn animation off.
- Anonymous visitors read published content only. Never `enquiries` or `users`.
- No real patient data in code, tests, seeds or docs. Phase 1 enquiries store name, phone, message and consent only.

## Working with git

- Never commit or push to `main`. Create a feature branch (`git switch -c feature/<name>`), push it and open a pull request.
- Commits are authored as `afzal-sayed`. Do not add AI or co-author lines to commit messages.
- The repository uses SHA-256 object hashes, as on GitHub: create clones with `git clone` on Git 2.45 or newer.

## Database hosting

Development uses local PostgreSQL. A Neon project is linked through `.neon` (ignored by git); create a dev branch before pointing the app at it. See [docs/local-dev.md](docs/local-dev.md).

## Known gaps

- `Dockerfile` and `docker-compose.yml` come from the Payload template (MongoDB and pnpm) and have not been updated for PostgreSQL and npm. Do not rely on them yet.
- Staff 2FA, rate limiting and the enquiry form are still to come.
