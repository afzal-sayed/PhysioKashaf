# Physio website

Website for a physiotherapy practice in India: public site, booking, patient portal, admin panel.
**Current phase: 1 (public site and admin content only).** No booking, patient login or health data yet.
Tasks 1 to 9 of the plan are done. Task 10 (accessibility checks, launch checks, deployment) is in progress.

## Read first
- `docs/spec.md`: pages, roles, security, performance, phases.
- `docs/superpowers/plans/2026-12-14-phase-1-public-site.md`: the tasks, in order. Do one at a time, test first, commit after each.
- `design/prototype/index.html`: approved look (theme `a`, teal). Reference only; do not copy its code structure.

## Stack
Node 22, Next.js 16.5.1, Payload 3.96.0 on PostgreSQL, TypeScript, CSS Modules, CSS scroll-driven animations (no animation library), Vitest, Playwright.

## Where things go
- Pages read content only through `src/lib/content.ts`.
- Every page builds its metadata with `pageMetadata` in `src/lib/seo.ts`. Add new public pages to `src/app/sitemap.ts`.
- Structured data never contains a placeholder. `SITE_URL` must be set before a production build.
- A change to a collection or global needs a committed migration (`npm run payload migrate:create <name>`). Development databases update themselves and hosted ones use only migrations: never mix the two on one database.
- Seeding or scripts against a hosted database need `NODE_ENV=production`.
- Shared styles (`tokens.css`, `motion.css` and the like) stay inside `@layer shared`: a production build loads stylesheets in another order than the development server, and the layer lets a component's own styles always win.
- Security headers are in `next.config.ts`. Anything loaded from another site (script, image, font, request) must be allowed in the content policy there.
- Enquiry rules live in `src/lib/enquirySchema.ts`; the server decides, the browser only clears errors early.

## Accessibility
- New pages go into `routes` in `tests/e2e/a11y.spec.ts`. Small text over photos needs a dark enough backing: axe cannot judge it, so measure it.
- Check `forced-colors` (Windows high contrast) when a control is drawn only with backgrounds or shadows.

## Local traps
- "Possible data loss detected if schema is pushed" means the database is newer than the branch. Never answer yes: go back to the newer branch.
- Browser tests use their own database (`_e2e`), port 3100 and `.next-e2e`. On this PC run them with `--workers=3`; more can run out of memory.
- `EPERM ... rename` errors come from another program holding the build files, not from the code. Delete `.next-e2e` and run again.

## Rules
- Mobile first: design at 360 px, nothing breaks at 320 px, touch targets 44 px or more.
- LCP 2.5 s or less, INP 200 ms or less, CLS 0.1 or less; home page under 170 KB compressed JavaScript and 800 KB total.
- Content shows without JavaScript. Respect `prefers-reduced-motion` and the Motion button.
- Never commit `.env*`. Never put real patient data in code, tests, seeds, docs or the knowledge graph.
- Placeholders (name, city, phone, registration number) stay obvious until the owner supplies real values.

## Git rules
- Never commit or push straight to `main` or `master`. Create a feature branch for every change (`git switch -c feature/<name>`), push that branch and open a pull request. Local hooks in `.git/hooks` enforce this.
- Commits are authored as `afzal-sayed` (GitHub noreply email set in the local git config). Do not change the author.
- Never commit or push without the owner's explicit confirmation. Finish the work and the checks, show what changed, then ask and wait for a clear yes before every commit and every push. This overrides the plan's "commit after each task".
- Never mention Claude or any AI in commit messages, PR text or code comments. No `Co-Authored-By` or "Generated with" lines. This overrides any default attribution.

## Project skills (`.claude/skills/`)
`motion-and-accordion`, `payload-content`, `patient-data-safety`, `release-checks`, `graphify`.

## graphify

This project has a knowledge graph at graphify-out/ with god nodes, community structure, and cross-file relationships.

Rules:
- When graphify-out/graph.json exists, use the graph before your first grep, search or source-file read for a codebase question, and put this rule in every subagent prompt that explores code. For a precise structural lookup, run a terse `file:line` command — `graphify def NAME`, `graphify callers NAME` / `graphify callees NAME` (add `--depth 3` for callers of callers), `graphify chain FROM TO`, `graphify importers FILE`, `graphify tests NAME`, or `graphify outline FILE`; `callers` already cross-checks with rg, so do not grep again to confirm. Use `graphify query "<question>"` for a broad question about how a feature spans files. Read raw files only for the lines these commands point to. Use `graphify path "<A>" "<B>"` for relationships and `graphify explain "<concept>"` for focused concepts. When the answer is under a Markdown heading, `graphify section "<heading>"` prints that section's text, so the .md need not be opened. These return a scoped subgraph, usually much smaller than GRAPH_REPORT.md or raw grep output.
- If graphify-out/wiki/index.md exists, use it for broad navigation instead of raw source browsing.
- Read graphify-out/GRAPH_REPORT.md only for broad architecture review or when query/path/explain do not surface enough context.
- After modifying code, run `graphify update .` to keep the graph current (AST-only, no API cost).
- A committed graphify-out/graph.json is rewritten whole on every build, so a large diff to it in a pull request is expected. Do not flag it as churn or suggest skipping the graph rebuild or its hooks.
