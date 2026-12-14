# Phase 1 build plan: public site

Phase 1 ships the public site in Next.js, editable from the admin panel. Booking, patient login and progress come in phases 2 and 3, so the prototype's time picker becomes an enquiry form.

> For agentic workers: use superpowers:subagent-driven-development or superpowers:executing-plans, task by task.

**Architecture:** one Next.js app with Payload inside it and one PostgreSQL database. Public pages render on the server and are cached; publishing in the admin refreshes them.

**Tech stack:** Node 22, Next.js 16.5.1, Payload 3.96.0 (`@payloadcms/next`, `db-postgres`, `storage-s3`), TypeScript, CSS Modules, GSAP 3.15.1, Vitest, Playwright.

**Spec:** the first tab of this document. Visual reference: the approved [home page prototype](https://claude.ai/artifact/Auv9VCExH5uDES3pAJ8FHy).

## Rules for every task

- Mobile targets: LCP 2.5 s or less, INP 200 ms or less, CLS 0.1 or less.
- Home page: under 170 KB compressed JavaScript and under 800 KB total first load.
- WCAG 2.2 AA; touch targets 44 px or more; design at 360 px, nothing breaks at 320 px.
- Animate `transform`, `opacity` and `clip-path` only. The accordion's row height is the one exception.
- `prefers-reduced-motion` and the Motion button turn all animation off; content stays visible.
- Content is readable before JavaScript loads. The hero heading and image are never hidden to be animated in.
- Teal theme, colours and type copied from the prototype's theme `a`. Fonts self-hosted through `next/font`, two weights at most.
- AI images keep the label "Illustrative image" until replaced by consented photos.

This changes one line of the spec, which says to skip heavy animation. Smooth motion is allowed within the budget above; if a build exceeds it, motion is cut first.

## Review focus

- JavaScript fails or is slow: all text, images and accordion headings still show.
- Long admin content (a 90-character service name, a five-paragraph answer): the accordion grows fully, nothing is clipped.
- Rapid repeated taps on the accordion: it ends in the state of the last tap.
- No photo uploaded for a service: the row is text only, with no empty box.
- Enquiry submitted twice or by a bot: one record at most for a person, none for the bot.

## Task 1: project setup

**Files:** new repo `physio-site` with `package.json`, `payload.config.ts`, `app/(site)/`, `app/(payload)/`, `.env.example`, `vitest.config.ts`, `playwright.config.ts`, `.github/workflows/ci.yml`.

- [ ] Scaffold with `npx create-payload-app@3.96.0` (blank template, PostgreSQL), then pin the versions above.
- [ ] Write `tests/e2e/smoke.spec.ts`: `/` returns 200 and has one `h1`; `/admin` shows the login screen. Run in Chromium and WebKit.
- [ ] Run `npx playwright install chromium webkit`, then `npx playwright test`. Fails until the home route exists.
- [ ] Add the minimal home route; tests pass.
- [ ] CI runs type check, unit tests, end-to-end tests and build. Commit.

## Task 2: content model and access

**Files:** `collections/{Users,Media,Services,Posts,Videos,Faqs,Enquiries}.ts`, `globals/{Practice,HomePage}.ts`, `access/isStaff.ts`, `lib/content.ts`.

**Produces:** `getPractice()`, `getHome()`, `getServices()`, `getService(slug)`, `getPosts()`, `getPost(slug)`, `getVideos()`, `getFaqs()`, returning Payload's generated types.

- [ ] Write `tests/int/access.test.ts`: an anonymous request can read published services and posts, cannot read drafts, cannot read `enquiries`, cannot create users; `media` upload without `alt` is rejected.
- [ ] Run `npx vitest run`; it fails.
- [ ] Define the collections. `Services`: `title`, `slug`, `summary`, `body`, `image` (optional), `order`. `Practice`: name, city, phone, WhatsApp number, registration number, address, hours.
- [ ] Add `afterChange` hooks that call `revalidateTag` for the matching getter. Tests pass. Commit.

## Task 3: theme, layout and mobile bar

**Files:** `app/(site)/layout.tsx`, `app/(site)/tokens.css`, `components/{Header,ActionBar,Footer,Media}.tsx`.

**Produces:** CSS variables copied from the prototype; `<Media resource priority? illustrative? />` rendering `next/image` with fixed dimensions and a skeleton.

- [ ] Write `tests/e2e/layout.spec.ts`: at 320, 360, 820 and 1280 px there is no sideways scroll; the Call, WhatsApp and Book bar shows below 800 px only; a skip link is the first focus stop.
- [ ] Implement, including `viewport-fit=cover` and safe-area padding for iPhone. Tests pass. Commit.

## Task 4: motion system

**Files:** `components/motion/{MotionProvider,MotionToggle,Reveal}.tsx`, `lib/motion.ts`.

**Produces:** `useMotion(): { enabled: boolean; toggle(): void }`; `<Reveal as? delay?>`; tokens `--ease: cubic-bezier(.2,.8,.2,1)`, `--fast: 180ms`, `--mid: 320ms`, `--slow: 700ms`.

- [ ] Write `tests/e2e/motion.spec.ts`: with reduced motion emulated, or JavaScript disabled, every `Reveal` child has opacity 1; the toggle choice survives a reload.
- [ ] Implement. Hover, press and page entrance use CSS. GSAP and ScrollTrigger load by dynamic `import()` after the page is idle, only for scroll-linked effects. Revert them when motion is off.
- [ ] Tests pass. Commit.

## Task 5: smooth accordion

**Files:** `components/Accordion.tsx`, `components/Accordion.module.css`.

**Produces:** `Accordion({ items, defaultOpenId }: { items: { id: string; title: string; content: React.ReactNode }[]; defaultOpenId?: string })`. One item open at a time.

Use a button and region, not `<details>`, so open and close animate the same way on iPhone and Android. No animation library.

```css
.panel { display: grid; grid-template-rows: 0fr; transition: grid-template-rows var(--mid) var(--ease); }
.panel[data-open='true'] { grid-template-rows: 1fr; }
.clip { overflow: hidden; min-height: 0; } /* padding goes on a child of .clip */
```

- [ ] Write `tests/e2e/accordion.spec.ts` (Chromium and WebKit): opening B closes A; `aria-expanded` matches; Enter and Space toggle; links in a closed panel cannot be focused (`inert`); mid-transition height is between 0 and full, both opening and closing.
- [ ] Add cases: five taps in quick succession end open; a five-paragraph answer is not clipped; with reduced motion the change is instant.
- [ ] Run; fails. Implement. Add the icon rotation and a content fade of `--fast`. Tests pass. Commit.

## Task 6: home page

**Files:** `app/(site)/page.tsx`, `components/home/{Hero,Statement,Approach,Services,BodyMap,FirstVisit,VideoRail}.tsx`.

**Consumes:** Task 2 getters, `Media`, `Reveal`, `Accordion`.

- [ ] Write `tests/e2e/home.spec.ts`: sections appear in the prototype's order; tapping Knee on the body map shows the knee checks and the urgent-care note; no video player loads before a tap; a service without an image renders no image box; CLS is 0.1 or less.
- [ ] Port one section at a time from the prototype; commit after each. Server components by default; `BodyMap` and `VideoRail` are client components.
- [ ] Hero uses a portrait crop below 800 px and `priority` loading. Tests pass.

## Task 7: other public pages

**Files:** `app/(site)/{about,services/[slug],blog,blog/[slug],media,contact,privacy,terms}/page.tsx`, `not-found.tsx`.

- [ ] Write `tests/e2e/pages.spec.ts`: each route returns 200 with a unique title; a draft or unknown slug returns 404; a post shows author, review date and medical disclaimer.
- [ ] Implement with the Task 2 getters. Publishing a change in admin appears on the page without a redeploy. Tests pass. Commit.

## Task 8: enquiry form

**Files:** `components/EnquiryForm.tsx`, `app/(site)/actions/enquiry.ts`, `lib/enquirySchema.ts`.

**Produces:** `submitEnquiry(formData: FormData): Promise<{ ok: true } | { ok: false; errors: Record<string, string> }>`.

- [ ] Write `tests/int/enquiry.test.ts`: valid name, 10-digit Indian mobile and consent creates one record; missing consent or bad phone returns a field error; a filled honeypot returns `ok` and stores nothing; the same phone and message within 10 minutes stores one record; a sixth try from one address within an hour is refused.
- [ ] Run; fails. Implement with server-side validation. Do not ask for medical history. Tests pass. Commit.

## Task 9: SEO

**Files:** `app/sitemap.ts`, `app/robots.ts`, `lib/seo.ts`.

- [ ] Write `tests/e2e/seo.spec.ts`: canonical URL and social image on each page; `Physiotherapy` and `BlogPosting` structured data parse; `robots.txt` disallows `/admin` and `/portal`; drafts are absent from the sitemap.
- [ ] Implement. Tests pass. Commit.

## Task 10: release gates and deployment

**Files:** `lighthouserc.json`, `tests/e2e/a11y.spec.ts`, `Dockerfile`, `docs/deploy.md`.

- [ ] Add Lighthouse CI budgets with the numbers in the rules above, and axe checks on every route with no serious or critical issues.
- [ ] Deploy to a Mumbai-region server with managed PostgreSQL and R2 or S3. Turn on 2FA for staff, login lockout after 5 tries, and daily backups.
- [ ] Restore one backup into an empty database.
- [ ] Test on a real iPhone and a low-end Android phone: scrolling, accordion, bottom bar, hero crop.
- [ ] Replace every placeholder: name, city, phone, registration number and policies.
