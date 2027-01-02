# Graph Report - Physio-website  (2027-01-02)

## Corpus Check
- 230 files · ~111,912 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 6 file(s) not represented in the graph (top: (none) 4, .scss 1, .ico 1)

## Summary
- 989 nodes · 2355 edges · 51 communities (41 shown, 10 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 64 edges (avg confidence: 0.9)
- Token cost: 182,460 input · 0 output

## Graph Freshness
- Built from commit: `ba2473da`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- browser
- seo.ts
- Layout, Header and Motion
- Content Model and Access
- Videos and Generated Types
- importMap.js
- @playwright/test
- steps
- RangeOfMotion.tsx
- CLAUDE.md
- contact.ts
- Enquiry Form Code
- SEO, accessibility and responsive design
- ci.yml
- TypeScript Config
- postgres
- spec.md
- Runtime Dependencies
- check
- devDependencies
- env
- NPM Scripts
- dotenv
- Performance and low-end mobile
- on
- Prettier Config
- ESLint Config
- Rules for every task
- Architecture, data and security
- vercel.json
- heroSlides.ts
- video.ts
- 2026-12-14-phase-1-public-site.md
- placeholder.ts
- (site)/page.tsx
- (site)/[slug]/page.tsx
- a11y.spec.ts
- @payloadcms/db-postgres
- README.md
- enquiry.spec.ts
- seo.spec.ts
- render-spine.mjs
- overrides
- pages.spec.ts
- details/page.tsx
- admin.spec.ts
- accordion.spec.ts
- inner.spec.ts

## God Nodes (most connected - your core abstractions)
1. `payload` - 47 edges
2. `next` - 43 edges
3. `getPractice` - 40 edges
4. `pageMetadata()` - 28 edges
5. `PageShell()` - 28 edges
6. `HomePage()` - 24 edges
7. `@playwright/test` - 23 edges
8. `Arc()` - 19 edges
9. `react` - 19 edges
10. `Reveal()` - 18 edges

## Surprising Connections (you probably didn't know these)
- `Task 2: content model and access` --references--> `Practice`  [INFERRED]
  docs/superpowers/plans/2026-12-14-phase-1-public-site.md → src/payload-types.ts
- `Rules` --semantically_similar_to--> `No real patient data rule`  [INFERRED] [semantically similar]
  docs/local-dev.md → CLAUDE.md
- `Mobile first rule` --semantically_similar_to--> `Design for 360 px first`  [INFERRED] [semantically similar]
  CLAUDE.md → docs/spec.md
- `Performance budgets` --semantically_similar_to--> `Mobile performance targets`  [INFERRED] [semantically similar]
  CLAUDE.md → docs/spec.md
- `Content shows without JavaScript` --semantically_similar_to--> `Content readable before JavaScript loads`  [INFERRED] [semantically similar]
  CLAUDE.md → docs/superpowers/plans/2026-12-14-phase-1-public-site.md

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Patient data protection rules** — docs_spec_deny_by_default_access, docs_spec_staff_two_factor_authentication, docs_spec_login_lockout_and_rate_limits, docs_spec_patient_data_access_logging, docs_spec_encrypted_backups_and_monthly_restore_test, docs_spec_guardian_consent_for_under_18_accounts, docs_spec_dpdp_compliance, docs_spec_no_cdn_caching_of_portal_or_admin [EXTRACTED 1.00]
- **Motion policy across docs** — docs_superpowers_plans_2026_12_14_phase_1_public_site_animate_only_transform_opacity_and_clip_path, docs_superpowers_plans_2026_12_14_phase_1_public_site_motion_within_the_performance_budget, docs_superpowers_plans_2026_12_14_phase_1_public_site_motion_can_be_turned_off, docs_superpowers_plans_2026_12_14_phase_1_public_site_content_readable_before_javascript_loads, readme_css_scroll_driven_animations_without_an_animation_library [INFERRED 0.85]
- **Enquiry submission and abuse protection** — src_components_enquiryform, src_app_site_actions_enquiry, src_lib_enquiryschema, src_lib_enquiry, src_collections_enquiries, src_collections_enquiryattempts, readme_enquiry_spam_and_rate_limits [INFERRED 0.95]

## Communities (51 total, 10 thin omitted)

### Community 0 - "browser"
Cohesion: 0.22
Nodes (9): if, needs, runs-on, strategy, timeout-minutes, browser, browser, fail-fast (+1 more)

### Community 1 - "seo.ts"
Cohesion: 0.05
Nodes (81): About page, Blog articles, Condition service pages, Contact page, Home page, Legal pages, Media page, Site map and pages (+73 more)

### Community 2 - "Layout, Header and Motion"
Cohesion: 0.06
Nodes (39): Task 4: motion system, Colour journey of sliding sheets, Cursor effects from one listener, Full-screen phone menu, Glass and soft shadows, Inner page shell, Look and feel, Measuring arc signature (+31 more)

### Community 3 - "Content Model and Access"
Cohesion: 0.06
Nodes (56): Task 2: content model and access, payload, sharp, vitest, allow(), hiddenExcept(), is(), ownerField() (+48 more)

### Community 4 - "Videos and Generated Types"
Cohesion: 0.05
Nodes (38): Auth, CategoriesSelect, Category, CollectionsWidget, Config, EnquiriesSelect, EnquiryAttempt, EnquiryAttemptsSelect (+30 more)

### Community 5 - "importMap.js"
Cohesion: 0.05
Nodes (27): contentPolicy, dirname, __filename, nextConfig, securityHeaders, @payloadcms/ui@3.96.0, @payloadcms/next, @payloadcms/ui (+19 more)

### Community 7 - "steps"
Cohesion: 0.31
Nodes (9): steps, steps, id, name, run, uses, with, cache (+1 more)

### Community 8 - "RangeOfMotion.tsx"
Cohesion: 0.10
Nodes (18): outline(), angleAt(), foot, forearm, hand, head, Joint, joints (+10 more)

### Community 9 - "CLAUDE.md"
Cohesion: 0.20
Nodes (13): Next.js upgrade reminders, This is NOT the Next.js you know, Feature branches only, Git rules, graphify, Obvious placeholders rule, Owner confirmation before commit or push, Physio website (+5 more)

### Community 10 - "contact.ts"
Cohesion: 0.15
Nodes (19): ContactPage(), ActionBar(), Footer(), body, BodyFigure(), right, areas, BodyMap() (+11 more)

### Community 11 - "Enquiry Form Code"
Cohesion: 0.05
Nodes (54): Honeypot, duplicate and rate-limit checks, Enquiry form, Enquiry spam and rate limits, Minimal enquiry data, Trusted x-forwarded-for requirement, clientAddress(), enquiryAction(), POST() (+46 more)

### Community 12 - "SEO, accessibility and responsive design"
Cohesion: 0.25
Nodes (8): Mobile first rule, Design for 360 px first, Fixed bottom bar on phones, Named author, review date and sources on articles, SEO, accessibility and responsive design, Structured data, WCAG 2.2 level AA, Lighthouse CI budgets and axe checks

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
Nodes (15): dependencies, cross-env@^7.0.3, graphql@^16.8.1, next@16.5.1, payload@3.96.0, @payloadcms/next@3.96.0, @payloadcms/richtext-lexical@3.96.0, @payloadcms/storage-s3@3.96.0 (+7 more)

### Community 18 - "check"
Cohesion: 0.29
Nodes (7): if, outputs, runs-on, services, timeout-minutes, check, site_changed

### Community 19 - "devDependencies"
Cohesion: 0.08
Nodes (29): description, devDependencies, axe-core@4.14.1, eslint@^9.16.0, @playwright/test@1.63.0, prettier@^3.4.2, tsx@4.23.15, @types/node@22.19.9 (+21 more)

### Community 20 - "env"
Cohesion: 0.33
Nodes (6): env, DATABASE_URL, PAYLOAD_SECRET, TEST_DATABASE_URL, TOKEN, env

### Community 21 - "NPM Scripts"
Cohesion: 0.14
Nodes (14): scripts, build, build:deploy, check:migrations, dev, generate:importmap, generate:types, lint (+6 more)

### Community 23 - "Performance and low-end mobile"
Cohesion: 0.33
Nodes (7): Performance budgets, Mobile performance targets, Performance and low-end mobile, Server-rendered cached pages refreshed on publish, Skip heavy animation and sliders, Video player loads only on tap, Motion within the performance budget

### Community 24 - "on"
Cohesion: 0.40
Nodes (5): on, pull_request, push, types, branches

### Community 25 - "Prettier Config"
Cohesion: 0.40
Nodes (4): printWidth, semi, singleQuote, trailingComma

### Community 26 - "ESLint Config"
Cohesion: 0.50
Nodes (3): eslintConfig, eslint-config-next@16.5.1, eslint-config-next

### Community 27 - "Rules for every task"
Cohesion: 0.40
Nodes (6): Content shows without JavaScript, Animate only transform, opacity and clip-path, Content readable before JavaScript loads, Illustrative image label, Motion can be turned off, Rules for every task

### Community 28 - "Architecture, data and security"
Cohesion: 0.13
Nodes (20): Architecture, data and security, Deny by default access, DPDP compliance, Email one-time code login, Encrypted backups and monthly restore test, Fully custom React and Node, Guardian consent for under-18 accounts, Login lockout and rate limits (+12 more)

### Community 30 - "vercel.json"
Cohesion: 0.25
Nodes (7): buildCommand, main, framework, git, deploymentEnabled, regions, $schema

### Community 31 - "heroSlides.ts"
Cohesion: 0.15
Nodes (16): Resistance band photo: older woman doing a seated leg exercise, Hero photo: woman in overhead stretch on dark teal background, Hero cutout: woman in overhead stretch, transparent background, Hero variants: layered, photo banner or slider, HeroSliderFixture(), Hero(), HeroSlideView(), LayeredHero() (+8 more)

### Community 32 - "video.ts"
Cohesion: 0.60
Nodes (3): toEmbedUrl(), YOUTUBE, youtubeId()

### Community 34 - "2026-12-14-phase-1-public-site.md"
Cohesion: 0.46
Nodes (7): Phase 1 build plan: public site, Review focus, Task 1: project setup, Task 3: theme, layout and mobile bar, Task 6: home page, Task 8: enquiry form, Task 9: SEO

### Community 35 - "placeholder.ts"
Cohesion: 0.20
Nodes (6): before, dir, dirExisted, indexFile, root, run

### Community 36 - "(site)/page.tsx"
Cohesion: 0.05
Nodes (51): Button and region accordion instead of details, Task 5: smooth accordion, Doctor portfolio, @payloadcms/richtext-lexical, AccordionFixture(), generateMetadata(), HomePage(), Props (+43 more)

### Community 37 - "(site)/[slug]/page.tsx"
Cohesion: 0.26
Nodes (7): OwnPage(), Part(), Props, toRailVideos(), RailVideo, Page, Video

### Community 38 - "a11y.spec.ts"
Cohesion: 0.29
Nodes (3): axeSource, Finding, routes

### Community 40 - "@payloadcms/db-postgres"
Cohesion: 0.15
Nodes (3): @payloadcms/db-postgres@3.96.0, @payloadcms/db-postgres, migrations

### Community 41 - "README.md"
Cohesion: 0.10
Nodes (28): No real patient data rule, Local development setup, Neon dev branch before use, Neon (hosted, planned), Neon project, PostgreSQL (local), Rules, GSAP loaded after idle (+20 more)

### Community 42 - "enquiry.spec.ts"
Cohesion: 0.47
Nodes (4): addr(), fill(), mobile(), octet()

### Community 45 - "render-spine.mjs"
Cohesion: 0.50
Nodes (3): Glass spine sprite strip: 24 rotated views of teal lumbar vertebrae, Glass spine, frames

### Community 49 - "overrides"
Cohesion: 0.50
Nodes (4): esbuild, overrides, @esbuild-kit/core-utils, happy-dom

### Community 56 - "details/page.tsx"
Cohesion: 0.36
Nodes (6): DetailsFixture(), review(), Fees(), VideoRail(), formatRupees(), Review

## Knowledge Gaps
- **13 isolated node(s):** `Neon dev branch before use`, `Self-reported entries labelled`, `Staff roles: owner, receptionist, content editor`, `DPDP compliance`, `Guardian consent for under-18 accounts` (+8 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 344 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **10 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Task 1: project setup` connect `2026-12-14-phase-1-public-site.md` to `Content Model and Access`, `@playwright/test`, `CLAUDE.md`, `ci.yml`, `devDependencies`, `dotenv`?**
  _High betweenness centrality (0.132) - this node is a cross-community bridge._
- **What connects `Neon dev branch before use`, `Self-reported entries labelled`, `Staff roles: owner, receptionist, content editor` to the rest of the system?**
  _13 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `seo.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.05405405405405406 - nodes in this community are weakly interconnected._
- **Why does `next` connect `seo.ts` to `Layout, Header and Motion`, `Content Model and Access`, `(site)/page.tsx`, `importMap.js`, `(site)/[slug]/page.tsx`, `contact.ts`, `Enquiry Form Code`, `Runtime Dependencies`, `devDependencies`, `details/page.tsx`, `heroSlides.ts`?**
  _High betweenness centrality (0.127) - this node is a cross-community bridge._
- **Should `Layout, Header and Motion` be split into smaller, more focused modules?**
  _Cohesion score 0.059673659673659674 - nodes in this community are weakly interconnected._
- **Why does `payload` connect `Content Model and Access` to `seo.ts`, `(site)/page.tsx`, `importMap.js`, `README.md`, `Enquiry Form Code`, `Runtime Dependencies`, `devDependencies`, `admin.spec.ts`?**
  _High betweenness centrality (0.110) - this node is a cross-community bridge._
- **Should `Content Model and Access` be split into smaller, more focused modules?**
  _Cohesion score 0.061782661782661785 - nodes in this community are weakly interconnected._