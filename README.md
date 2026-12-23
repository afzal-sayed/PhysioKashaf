# Physio website

Website for a physiotherapy practice in India: public site, admin content, and later booking and a patient portal.

**Current phase: 1.** Public site and admin-edited content only. There is no booking, patient login or health data yet.

The site is called **PhysioKashaf**. City, phone, WhatsApp, address and registration number are placeholders such as `[City]` until the owner supplies real values.

## Stack

Node 22 or newer, Next.js 16.5.1, Payload 3.96.0 on PostgreSQL, TypeScript, CSS Modules, CSS scroll-driven animations (no animation library), Vitest, Playwright.

## Status

| Task | What | State |
| --- | --- | --- |
| 1 | Project setup, smoke tests, CI | Done |
| 2 | Content model and access rules | Done |
| 3 | Theme, layout, mobile action bar | Done |
| 4 | Motion system and Motion button | Done |
| 5 | Smooth accordion | Done |
| 6 | Home page | Done |
| 7 | Other public pages | Done |
| 8 | Enquiry form | Done |
| 9 to 10 | SEO and launch checks | Next |

The full plan is in [docs/superpowers/plans/2026-12-14-phase-1-public-site.md](docs/superpowers/plans/2026-12-14-phase-1-public-site.md) and the spec in [docs/spec.md](docs/spec.md).

## Look and feel

- **Signature:** a half circle of degree marks with a needle (`Arc`), like the tool used to measure how far a joint moves. It is the brand mark and shows scroll progress in the header, sweeps through the first-visit steps, and tracks how much of the enquiry form is filled in.
- **Colour journey:** home sections are `.sheet`s that slide over each other, from near-black to teal to pale mist and back. Dark ones also use `.dark`, which switches text, buttons and focus rings.
- **Scroll effects:** all CSS, in `src/app/(site)/scroll.css`. Older browsers, reduced motion and the Motion button get the finished layout with nothing dimmed or pinned.
- **Inner pages:** `PageShell` gives every page the dark header with a giant drifting word and the measuring arc (or a photo), and the content on a sheet that slides over it.
- **Phones:** a full-screen menu (`MobileMenu`, a native popover, so it works without JavaScript), sideways `.strip` rows for long lists of choices, and the angle shown beside the figure while dragging.
- **Cursor effects:** one listener, `PointerEffects`: buttons lean and ripple, `data-tilt` cards tilt, `data-cursor="Play"` labels the cursor, `data-preview` shows a photo beside it. Touch screens get the ripple only.
- **Glass and soft shadows:** frosted panels on dark sections and photos, soft raised cards on light ones. Everything clickable looks raised; only form fields look sunken.
- **Glass spine:** `public/img/spine.webp` holds 24 views drawn by `node scripts/render-spine.mjs`. It loads only on wide screens, near the enquiry form.

## Editing the home page in the admin

- **Hero (Home page):** with no slides, the hero is a layered banner: a giant word (the practice name, or your **Hero word**), sized so it is never covered, beside or above a cut-out person. To use your own person, upload a **Hero cutout** with a transparent background. A plain **Hero image** without a cut-out gives a classic photo banner. Two to five **Hero slides** turn it into a slider that never advances by itself.
- **Doctor (Portfolio):** name, title, photo, introduction, highlights, qualifications, areas of focus and memberships. Facts stay in square brackets until real ones are entered; real numbers count up on screen.

## Staff accounts and roles

The first account created is the **Owner**, and there is always at least one. Owners add people under **Users**. Rules are enforced on the server (`src/access/roles.ts`), not just hidden in the admin.

| | Owner | Receptionist | Content editor |
| --- | --- | --- | --- |
| Enquiries | Full | Full | None |
| Services, posts, videos, FAQs | Full | None | Drafts only; the owner publishes |
| Photos | Full | None | Upload only |
| Practice, home page, portfolio, users | Full | None | None |

Passwords need 12 characters with a capital and small letter, a number and a symbol, and no common words, name or email. Five wrong tries lock an account for 15 minutes.

## Enquiry form

- Stores only name, mobile number, message and consent, checked on the server. It works without JavaScript.
- A hidden field catches bots, the same phone and message within 10 minutes is stored once, and an address gets five tries an hour (stored as a salted hash).
- Behind a proxy or CDN, make sure the platform sets `x-forwarded-for` itself.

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
   | `SITE_URL` | Public address of the site, for example `https://example.com`. Set it before `npm run build`: canonical links, the sitemap and link previews use it |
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
| `npm run test:e2e` | End-to-end tests in Chromium and WebKit (Playwright; starts its own server on port 3100 with its own `_e2e` database) |
| `npm run generate:types` | Regenerate `src/payload-types.ts` after changing collections |
| `graphify update .` | Refresh the code knowledge graph in `graphify-out/` |

First time with Playwright: `npx playwright install chromium webkit`.

## Project layout

```
src/
  app/(site)/       public pages, layout, tokens.css, motion.css, scroll.css
  app/(payload)/    Payload admin and API (generated routes)
  collections/      Users, Media, Services, Posts, Videos, Faqs, Enquiries
  globals/          Practice, HomePage, Portfolio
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

- Commit or push only after the owner confirms. Never commit or push to `main`. Create a feature branch (`git switch -c feature/<name>`), push it and open a pull request.
- Commits are authored as `afzal-sayed`. Do not add AI or co-author lines to commit messages.
- The repository uses SHA-256 object hashes, as on GitHub: create clones with `git clone` on Git 2.45 or newer.

## Database hosting

Development uses local PostgreSQL. A Neon project is linked through `.neon` (ignored by git); create a dev branch before pointing the app at it. See [docs/local-dev.md](docs/local-dev.md).

## Known gaps

- `Dockerfile` and `docker-compose.yml` come from the Payload template (MongoDB and pnpm) and have not been updated for PostgreSQL and npm. Do not rely on them yet.
- Staff 2FA and an alert for new enquiries are still to come.
