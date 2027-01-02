# PhysioKashaf

Website and admin panel for a physiotherapy practice in India. Visitors learn how treatment works and ask for an appointment; the practice runs all of it from one admin panel, without a developer.

City, phone, address, registration number and other facts are shown as placeholders such as `[City]` until the owner enters real ones, so nothing invented can pass as true.

## What makes it different

Most clinic websites are a template: a stock photo, a list of services and a contact form. This one is designed around how a body moves.

- **You can try it, not just read it.** Visitors drag a joint to see how far it moves and what each angle lets them do in daily life. They tap where it hurts on a glowing body map, see what an assessment checks, and the booking form already knows the area.
- **One idea runs through the design.** A half circle of degree marks with a needle, like the tool physiotherapists use to measure movement, is the logo, the scroll progress, the first-visit guide and the form's progress.
- **Rich, but light.** Layered scrolling, 3D cards, buttons that lean towards the cursor and a glass spine that turns as you scroll, all without an animation library. On a simulated slow phone the home page loads 283 KB in total and shows its main content in about 1.5 seconds.
- **It works for everyone.** Every page is tested for WCAG 2.2 AA problems, keyboard use and high-contrast mode. A Motion button turns all movement off, and the pages can be read and the form sent without JavaScript.
- **Privacy is built in, not added.** The form asks for as little as possible, there are no tracking cookies, videos load only when played, and the area that hurts never appears in a web address.
- **Honest by design.** Articles name their author and review date, stock pictures are labelled, safety advice says when to see a doctor, and placeholders are never sent to search engines as facts.
- **Made for India.** Phone numbers work however they are typed, WhatsApp is one tap away, and the design starts from a 360 px phone on a slow connection.

## For visitors

| Page | What it offers |
| --- | --- |
| Home | Range-of-motion tool, body map, services, first-visit guide, videos, common questions and the booking form |
| Services | An overview and a page for each condition, with advice on when to see a doctor |
| About | The physiotherapist's qualifications, focus areas, memberships and registration |
| Blog | Articles with author, review date and sources |
| Videos | Short exercises, filtered by topic |
| Contact | Booking form, call, WhatsApp, map and opening hours |
| Privacy and Terms | Plain-language pages about data, appointments and safe use |

The booking form sends a request, which the practice confirms by phone or WhatsApp. There is no online calendar, payment, patient login or medical record on this site.

## For the practice

Everything is edited at `/admin`: services, articles, videos, questions, photos, the home page, the portfolio, contact details, and how each page looks in Google and when shared.

Under **Practice**, the owner can also show a notice across the top of every page between two dates, such as a holiday closure, and list fees for the Services page. Phone numbers that cannot work are refused.

**Pages** holds the practice's own pages, such as `/home-visits`, built from text, photos, videos and booking buttons. Tick "Show in the menu" to add one to the end of the menu, or use **Menu** to choose the links, their names and their order. Social media links are under **Practice**.

**Videos** takes the link of a YouTube video or Short, or of a public Instagram reel or post. Nothing loads from either until a visitor presses play. **Social posts** takes the same kinds of links for "Follow us" on the home page and the Social page.

**Reviews** can be typed in by staff or sent by patients from the Reviews page. Those wait as drafts until the owner publishes them, and the first admin screen says how many are waiting.

**Enquiries** arrive as New and can be marked Called, Booked or Closed, with a private note. The list shows the newest first and can be filtered by status. The first admin screen shows how many are new, which have waited over a day, and lets the owner download all of them as a spreadsheet.

| | Owner | Receptionist | Content editor |
| --- | --- | --- | --- |
| Enquiries | Full | Full | None |
| Pages, services, posts, videos, social posts, reviews, questions | Full | None | Drafts only; the owner publishes |
| Photos | Full | None | Upload only |
| Practice, menu, home page, portfolio, users | Full | None | None |

The first account created is the owner, and there is always at least one.

## Technology

| Part | Choice | Why |
| --- | --- | --- |
| Website | Next.js 16 (App Router), React 19, TypeScript | Pages are built ahead of time and refreshed when content is published |
| Admin and content | Payload 3 | Runs inside the same app, with roles, drafts and versions |
| Database | PostgreSQL 17 | One database for content, staff and enquiries |
| Styling | CSS Modules, CSS scroll-driven animations | No animation or UI library to download |
| Images | Sharp and the Next.js image optimiser | AVIF and WebP in the right size, JPEG for link previews |
| Tests | Vitest, Playwright (Chromium and WebKit), axe-core | Rules, real browsers and accessibility |
| Automation | GitHub Actions, CodeQL, Dependabot | Every pull request is checked |
| Hosting | Vercel, or Docker (standalone Next.js server) | Photos can live in any S3-compatible storage |

Exact versions are in `package.json`.

## How it works

- **Reading content:** pages read only through `src/lib/content.ts`, as an anonymous visitor, so drafts and enquiries cannot leak into a page. Results are cached, and publishing refreshes them.
- **Sending an enquiry:** a server action checks the fields, drops bots and double submits, limits each address to five complete enquiries an hour, and then saves. An error never costs the visitor what they typed.
- **Search engines:** `src/lib/seo.ts` builds titles, canonical links, link previews and structured data (`Physiotherapy`, `BlogPosting`, `VideoObject`, breadcrumbs). The sitemap lists published pages only.
- **Motion:** scroll effects are CSS in `src/app/(site)/scroll.css`; one listener, `PointerEffects`, handles the cursor. Older browsers and reduced motion get the finished layout with nothing hidden.
- **Counting visits:** each page reports its own address to `/visit`, which adds one to that page's number for the day. Nothing about the visitor is stored, and robots, staff and browsers that ask not to be tracked are skipped.

## Security and privacy

- Access is denied by default and checked on the server for every role.
- Passwords need 12 characters with mixed types and no common words. Five wrong tries lock an account for 15 minutes.
- An enquiry holds name, phone, message, consent and optional choices (area, day, time). No medical history.
- A patient review cannot be published without the patient's consent, and the note on how they gave it is never public.
- Visitor addresses are kept only as salted hashes, and only for the hourly limit. Errors are logged without personal data.
- Uploads are limited to photos, so nobody can place a script on the site.
- Never put real patient data in code, tests, sample content or documents.

## Run it locally

You need Node 22 (the version the live site uses) and PostgreSQL 17. Database notes are in [docs/local-dev.md](docs/local-dev.md).

```powershell
Copy-Item .env.example .env   # then fill in the values; never commit .env
npm install
npm run seed
npm run dev
```

Open <http://localhost:3000>, and <http://localhost:3000/admin> to create the first account.

| Variable | Meaning |
| --- | --- |
| `DATABASE_URL` | PostgreSQL connection string |
| `MIGRATE_DATABASE_URL` | Optional, hosted sites only. Used for migrations instead of `DATABASE_URL`, for hosts whose usual address is pooled (on Neon, the direct address) |
| `PAYLOAD_SECRET` | Long random string that protects sign-ins |
| `SITE_URL` | Public address, for example `https://example.com`. Set it before building: canonical links, the sitemap and link previews use it |
| `S3_BUCKET`, `S3_ENDPOINT`, `S3_REGION`, `S3_ACCESS_KEY_ID`, `S3_SECRET_ACCESS_KEY` | Optional. Cloud storage for photos; without them photos go to the local `media` folder |
| `TEST_DATABASE_URL` | Separate database for the integration tests |
| `E2E_DATABASE_URL` | Optional. Database for the browser tests; by default the development name plus `_e2e`, created on first use |

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build`, `npm run start` | Production build and server |
| `npm run seed` | Adds invented sample content; safe to repeat |
| `npm run payload migrate:create <name>` | Writes the migration for a database change |
| `npm run check:migrations` | Fails if a database change has no migration |
| `npm run build:deploy` | Runs the migrations, then builds; for hosted databases |
| `npm run lint`, `npx tsc --noEmit` | Code style and type checks |
| `npm run test:int` | Integration tests |
| `npm run test:e2e` | Browser tests, on their own port and database |
| `npm run generate:types` | Updates `src/payload-types.ts` after changing a collection |

Before the first browser test, run `npx playwright install chromium webkit`.

## Database changes

A database gets its tables in one of two ways. Never mix them on one database.

- **Development and test databases** update themselves whenever Payload runs outside production.
- **Hosted databases** change only through the migrations in `src/migrations`.

After changing a collection or global, run `npm run payload migrate:create <name>` and commit the new files with the change. CI fails without them. A migration should only add: the running site still uses the old columns while the new version builds.

Any command pointed at a hosted database, such as seeding or a script, needs `NODE_ENV=production`; without it Payload changes the tables by itself.

## Project layout

```
src/
  app/(site)/       public pages and global styles
  app/(payload)/    admin panel and API
  collections/      content types, staff and enquiries
  globals/          practice details, home page and portfolio
  access/           roles and access rules
  components/       interface, with home/ and motion/
  lib/              content, enquiries, SEO and helpers
  seed/             sample content
tests/              browser (e2e/) and integration (int/) tests
scripts/            sample content, migration checks and the glass spine picture
docs/               specification and local setup
```

## Deployment

The `Dockerfile` builds a standalone server. Pages are built from the database, so first create or update its tables, then build with the same environment file:

```powershell
npm run payload migrate   # DATABASE_URL in .env: the hosted database, never a development one
docker build --secret id=env,src=.env -t physio-site .
```

- Run the migration step again before building each new version.
- Afterwards, put the development address back in `.env`. Otherwise `npm run dev` changes the hosted tables by itself.
- Keep `/app/media` on permanent storage, or set the `S3_` variables to save photos in a cloud bucket. On Vercel the bucket is required, and photos must be under 4 MB.
- On Vercel, `vercel.json` runs the site in Mumbai, and `SITE_URL` is needed only once the site has its own domain.
- Vercel builds with `npm run build:deploy`, so every deployment runs the migrations first. Only `main` is deployed (`git` in `vercel.json`). Before turning on preview deployments, give them their own database, or a branch that is not merged yet would change the live one.
- Behind a proxy or CDN, make sure it sets `x-forwarded-for` itself, because the enquiry limit relies on it.

## Contributing

- Work on a feature branch and open a pull request; never push to `main`. Merge when all checks are green.
- Design at 360 px first; nothing may break at 320 px, and touch targets are at least 44 px.
- Keep the home page under 170 KB of compressed JavaScript and 800 KB in total.
- Add a new public page to `src/app/sitemap.ts` and to the routes in `tests/e2e/a11y.spec.ts`.
- The repository uses SHA-256 object hashes, so clone it with Git 2.45 or newer.

### Common problems

- **"Possible data loss detected if schema is pushed":** the database is newer than your branch. Answer **N**; yes deletes the newer columns. Switch to an up-to-date branch.
- **`EPERM ... rename` on Windows:** another program has the build files open. Delete `.next-e2e` and run again.
- **Browser tests run out of memory:** run fewer at once with `npm run test:e2e -- --workers=3`.
