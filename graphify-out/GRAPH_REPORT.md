# Graph Report - Physio-website  (2026-12-24)

## Corpus Check
- 177 files · ~51,011 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: (none) 5, .scss 1, .ico 1)

## Summary
- 829 nodes · 1846 edges · 50 communities (40 shown, 10 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 63 edges (avg confidence: 0.9)
- Token cost: 182,460 input · 0 output

## Graph Freshness
- Built from commit: `9c224589`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- browser
- seo.ts
- Layout, Header and Motion
- Content Model and Access
- Videos and Generated Types
- @payloadcms/next
- @playwright/test
- steps
- RangeOfMotion.tsx
- CLAUDE.md
- README.md
- Enquiry Form Code
- Docker Template (Outdated)
- ci.yml
- TypeScript Config
- postgres
- spec.md
- Runtime Dependencies
- check
- devDependencies
- env
- NPM Scripts
- Package Metadata
- Vitest Setup
- on
- Prettier Config
- ESLint Config
- (site)/page.tsx
- Architecture, data and security
- SEO, accessibility and responsive design
- heroSlides.ts
- dotenv
- Accordion.tsx
- 2026-12-14-phase-1-public-site.md
- lib/password.ts
- a11y.spec.ts
- react
- [...slug]/route.ts
- Rules for every task
- enquiry.spec.ts
- seo.spec.ts
- render-spine.mjs
- graphql/route.ts
- inner.spec.ts
- @testing-library/react@16.3.0
- @types/react-dom@19.2.3
- typescript@5.7.3

## God Nodes (most connected - your core abstractions)
1. `next` - 36 edges
2. `getPractice` - 33 edges
3. `payload` - 33 edges
4. `PageShell()` - 24 edges
5. `pageMetadata()` - 24 edges
6. `HomePage()` - 21 edges
7. `@playwright/test` - 18 edges
8. `compilerOptions` - 17 edges
9. `Reveal()` - 16 edges
10. `react` - 16 edges

## Surprising Connections (you probably didn't know these)
- `Task 2: content model and access` --references--> `Practice`  [INFERRED]
  docs/superpowers/plans/2026-12-14-phase-1-public-site.md → src/payload-types.ts
- `Rules` --semantically_similar_to--> `No real patient data rule`  [INFERRED] [semantically similar]
  docs/local-dev.md → CLAUDE.md
- `Performance budgets` --semantically_similar_to--> `Mobile performance targets`  [INFERRED] [semantically similar]
  CLAUDE.md → docs/spec.md
- `Content shows without JavaScript` --semantically_similar_to--> `Content readable before JavaScript loads`  [INFERRED] [semantically similar]
  CLAUDE.md → docs/superpowers/plans/2026-12-14-phase-1-public-site.md
- `Content shows without JavaScript` --semantically_similar_to--> `Motion can be turned off`  [INFERRED] [semantically similar]
  CLAUDE.md → docs/superpowers/plans/2026-12-14-phase-1-public-site.md

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Patient data protection rules** — docs_spec_deny_by_default_access, docs_spec_staff_two_factor_authentication, docs_spec_login_lockout_and_rate_limits, docs_spec_patient_data_access_logging, docs_spec_encrypted_backups_and_monthly_restore_test, docs_spec_guardian_consent_for_under_18_accounts, docs_spec_dpdp_compliance, docs_spec_no_cdn_caching_of_portal_or_admin [EXTRACTED 1.00]
- **Motion policy across docs** — docs_superpowers_plans_2026_12_14_phase_1_public_site_animate_only_transform_opacity_and_clip_path, docs_superpowers_plans_2026_12_14_phase_1_public_site_motion_within_the_performance_budget, docs_superpowers_plans_2026_12_14_phase_1_public_site_motion_can_be_turned_off, docs_superpowers_plans_2026_12_14_phase_1_public_site_content_readable_before_javascript_loads, readme_css_scroll_driven_animations_without_an_animation_library [INFERRED 0.85]
- **Enquiry submission and abuse protection** — src_components_enquiryform, src_app_site_actions_enquiry, src_lib_enquiryschema, src_lib_enquiry, src_collections_enquiries, src_collections_enquiryattempts, readme_enquiry_spam_and_rate_limits [INFERRED 0.95]

## Communities (50 total, 10 thin omitted)

### Community 0 - "browser"
Cohesion: 0.22
Nodes (9): if, needs, runs-on, strategy, timeout-minutes, browser, browser, fail-fast (+1 more)

### Community 1 - "seo.ts"
Cohesion: 0.05
Nodes (84): About page, Blog articles, Condition service pages, Contact page, Home page, Legal pages, Media page, Site map and pages (+76 more)

### Community 2 - "Layout, Header and Motion"
Cohesion: 0.08
Nodes (29): Task 4: motion system, Doctor portfolio, generateMetadata(), manrope, RootLayout(), viewport, ActionBar(), Footer() (+21 more)

### Community 3 - "Content Model and Access"
Cohesion: 0.08
Nodes (44): Task 2: content model and access, sharp@^0.35.6, payload, sharp, allow(), hiddenExcept(), is(), ownerField() (+36 more)

### Community 4 - "Videos and Generated Types"
Cohesion: 0.06
Nodes (30): Auth, CollectionsWidget, Config, EnquiriesSelect, Enquiry, EnquiryAttempt, EnquiryAttemptsSelect, FaqsSelect (+22 more)

### Community 5 - "@payloadcms/next"
Cohesion: 0.19
Nodes (5): @payloadcms/next, importMap, Args, Args, GET

### Community 6 - "@playwright/test"
Cohesion: 0.15
Nodes (4): @playwright/test, widths, contentRoutes, staticRoutes

### Community 7 - "steps"
Cohesion: 0.31
Nodes (9): steps, steps, id, name, run, uses, with, cache (+1 more)

### Community 8 - "RangeOfMotion.tsx"
Cohesion: 0.07
Nodes (24): body, BodyFigure(), right, areas, BodyMap(), outline(), angleAt(), foot (+16 more)

### Community 9 - "CLAUDE.md"
Cohesion: 0.19
Nodes (13): Next.js upgrade reminders, This is NOT the Next.js you know, Feature branches only, Git rules, graphify, Owner confirmation before commit or push, Physio website, Project skills (`.claude/skills/`) (+5 more)

### Community 10 - "README.md"
Cohesion: 0.08
Nodes (33): Local development setup, Neon dev branch before use, Neon (hosted, planned), Neon project, PostgreSQL (local), Rules, Neon, dirname (+25 more)

### Community 11 - "Enquiry Form Code"
Cohesion: 0.09
Nodes (36): Honeypot, duplicate and rate-limit checks, Task 8: enquiry form, Enquiry form, Enquiry spam and rate limits, Minimal enquiry data, Trusted x-forwarded-for requirement, clientAddress(), enquiryAction() (+28 more)

### Community 12 - "Docker Template (Outdated)"
Cohesion: 0.09
Nodes (21): driver, command, image, logging, ports, volumes, command, depends_on (+13 more)

### Community 13 - "ci.yml"
Cohesion: 0.25
Nodes (7): concurrency, cancel-in-progress, group, jobs, name, permissions, contents

### Community 14 - "TypeScript Config"
Cohesion: 0.10
Nodes (20): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+12 more)

### Community 15 - "postgres"
Cohesion: 0.25
Nodes (8): services, POSTGRES_DB, POSTGRES_PASSWORD, env, image, options, ports, postgres

### Community 16 - "spec.md"
Cohesion: 0.23
Nodes (11): Build phases and launch checks, Goals, scope and assumptions, Patient data access logging, Patient portal, Patient portal and admin panel, Phase 1: public site and admin content, Phase 3: progress, exercise plans and access logs, Physiotherapy website: structure and build spec (+3 more)

### Community 17 - "Runtime Dependencies"
Cohesion: 0.13
Nodes (15): dependencies, cross-env@^7.0.3, graphql@^16.8.1, next@16.5.1, payload@3.96.0, @payloadcms/db-postgres@3.96.0, @payloadcms/next@3.96.0, @payloadcms/richtext-lexical@3.96.0 (+7 more)

### Community 18 - "check"
Cohesion: 0.33
Nodes (6): outputs, runs-on, services, timeout-minutes, check, site_changed

### Community 19 - "devDependencies"
Cohesion: 0.17
Nodes (12): devDependencies, eslint@^9.16.0, jsdom@28.0.0, @playwright/test@1.63.0, tsx@4.23.15, @types/node@22.19.9, @types/react@19.2.14, eslint (+4 more)

### Community 20 - "env"
Cohesion: 0.33
Nodes (6): env, DATABASE_URL, PAYLOAD_SECRET, TEST_DATABASE_URL, TOKEN, env

### Community 21 - "NPM Scripts"
Cohesion: 0.15
Nodes (13): scripts, build, dev, devsafe, generate:importmap, generate:types, lint, payload (+5 more)

### Community 22 - "Package Metadata"
Cohesion: 0.17
Nodes (11): description, axe-core@4.14.1, prettier@^3.4.2, engines, node, license, name, type (+3 more)

### Community 23 - "Vitest Setup"
Cohesion: 0.29
Nodes (6): vite-tsconfig-paths@6.0.5, @vitejs/plugin-react@4.5.2, vitest@4.1.12, vite-tsconfig-paths, @vitejs/plugin-react, vitest

### Community 24 - "on"
Cohesion: 0.50
Nodes (4): on, pull_request, push, branches

### Community 25 - "Prettier Config"
Cohesion: 0.40
Nodes (4): printWidth, semi, singleQuote, trailingComma

### Community 26 - "ESLint Config"
Cohesion: 0.50
Nodes (3): eslintConfig, eslint-config-next@16.5.1, eslint-config-next

### Community 27 - "(site)/page.tsx"
Cohesion: 0.10
Nodes (23): Resistance band photo: older woman doing a seated leg exercise, Hands-on shoulder assessment photo: therapist supporting a raised arm, MediaPage(), generateMetadata(), HomePage(), Approach(), Faq(), FirstVisit() (+15 more)

### Community 28 - "Architecture, data and security"
Cohesion: 0.13
Nodes (19): Architecture, data and security, Deny by default access, DPDP compliance, Email one-time code login, Encrypted backups and monthly restore test, Fully custom React and Node, Guardian consent for under-18 accounts, Login lockout and rate limits (+11 more)

### Community 30 - "SEO, accessibility and responsive design"
Cohesion: 0.25
Nodes (8): Mobile first rule, Design for 360 px first, Fixed bottom bar on phones, Named author, review date and sources on articles, SEO, accessibility and responsive design, Structured data, WCAG 2.2 level AA, Lighthouse CI budgets and axe checks

### Community 31 - "heroSlides.ts"
Cohesion: 0.09
Nodes (25): Hero photo: woman in overhead stretch on dark teal background, Hero cutout: woman in overhead stretch, transparent background, Hero variants: layered, photo banner or slider, Measuring arc signature, HeroSliderFixture(), Arc(), Props, Header() (+17 more)

### Community 33 - "Accordion.tsx"
Cohesion: 0.21
Nodes (8): Button and region accordion instead of details, Task 5: smooth accordion, AccordionFixture(), Accordion(), AccordionItem, Props, height(), panel()

### Community 34 - "2026-12-14-phase-1-public-site.md"
Cohesion: 0.52
Nodes (6): Phase 1 build plan: public site, Review focus, Task 1: project setup, Task 3: theme, layout and mobile bar, Task 6: home page, Task 9: SEO

### Community 35 - "lib/password.ts"
Cohesion: 0.33
Nodes (7): PasswordRules(), requireStrongPassword(), COMMON, MIN_LENGTH, passwordProblems(), PasswordRule, passwordRules

### Community 36 - "a11y.spec.ts"
Cohesion: 0.25
Nodes (3): axeSource, Finding, routes

### Community 37 - "react"
Cohesion: 0.29
Nodes (3): react@19.2.9, react, Args

### Community 38 - "[...slug]/route.ts"
Cohesion: 0.29
Nodes (6): DELETE, GET, OPTIONS, PATCH, POST, PUT

### Community 39 - "Rules for every task"
Cohesion: 0.15
Nodes (16): Content shows without JavaScript, No real patient data rule, Obvious placeholders rule, Performance budgets, Rules, Mobile performance targets, Performance and low-end mobile, Server-rendered cached pages refreshed on publish (+8 more)

### Community 40 - "enquiry.spec.ts"
Cohesion: 0.47
Nodes (4): addr(), fill(), mobile(), octet()

### Community 43 - "render-spine.mjs"
Cohesion: 0.50
Nodes (3): Glass spine sprite strip: 24 rotated views of teal lumbar vertebrae, Glass spine, frames

## Knowledge Gaps
- **13 isolated node(s):** `Neon dev branch before use`, `SHA-256 repository object format`, `Self-reported entries labelled`, `Staff roles: owner, receptionist, content editor`, `Colour journey of sliding sheets` (+8 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 287 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **10 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Task 1: project setup` connect `2026-12-14-phase-1-public-site.md` to `dotenv`, `Content Model and Access`, `@playwright/test`, `CLAUDE.md`, `ci.yml`, `Package Metadata`, `Vitest Setup`?**
  _High betweenness centrality (0.166) - this node is a cross-community bridge._
- **What connects `Neon dev branch before use`, `SHA-256 repository object format`, `Self-reported entries labelled` to the rest of the system?**
  _13 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `seo.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.05171664493698392 - nodes in this community are weakly interconnected._
- **Why does `next` connect `seo.ts` to `Accordion.tsx`, `Layout, Header and Motion`, `Content Model and Access`, `@payloadcms/next`, `RangeOfMotion.tsx`, `README.md`, `Enquiry Form Code`, `Runtime Dependencies`, `Package Metadata`, `(site)/page.tsx`, `heroSlides.ts`?**
  _High betweenness centrality (0.132) - this node is a cross-community bridge._
- **Should `Layout, Header and Motion` be split into smaller, more focused modules?**
  _Cohesion score 0.08326530612244898 - nodes in this community are weakly interconnected._
- **Why does `@playwright/test` connect `@playwright/test` to `dotenv`, `Accordion.tsx`, `a11y.spec.ts`, `enquiry.spec.ts`, `booking.spec.ts`, `seo.spec.ts`, `render-spine.mjs`, `inner.spec.ts`, `wow.spec.ts`, `devDependencies`, `Package Metadata`?**
  _High betweenness centrality (0.093) - this node is a cross-community bridge._
- **Should `Content Model and Access` be split into smaller, more focused modules?**
  _Cohesion score 0.08367254635911352 - nodes in this community are weakly interconnected._