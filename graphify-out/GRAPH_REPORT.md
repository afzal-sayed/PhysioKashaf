# Graph Report - Physio-website  (2026-12-24)

## Corpus Check
- 176 files · ~51,574 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 6 file(s) not represented in the graph (top: (none) 4, .scss 1, .ico 1)

## Summary
- 798 nodes · 1811 edges · 47 communities (40 shown, 7 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 63 edges (avg confidence: 0.9)
- Token cost: 182,460 input · 0 output

## Graph Freshness
- Built from commit: `f0da07a8`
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
- Portfolio.tsx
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
- VideoRail.tsx
- a11y.spec.ts
- Site map and pages
- Approach.tsx
- Rules for every task
- enquiry.spec.ts
- seo.spec.ts
- render-spine.mjs
- accordion.spec.ts
- inner.spec.ts

## God Nodes (most connected - your core abstractions)
1. `next` - 38 edges
2. `getPractice` - 34 edges
3. `payload` - 33 edges
4. `PageShell()` - 24 edges
5. `pageMetadata()` - 24 edges
6. `HomePage()` - 21 edges
7. `@playwright/test` - 18 edges
8. `compilerOptions` - 17 edges
9. `react` - 16 edges
10. `Reveal()` - 16 edges

## Surprising Connections (you probably didn't know these)
- `Task 2: content model and access` --references--> `Practice`  [INFERRED]
  docs/superpowers/plans/2026-12-14-phase-1-public-site.md → src/payload-types.ts
- `Rules` --semantically_similar_to--> `No real patient data rule`  [INFERRED] [semantically similar]
  docs/local-dev.md → CLAUDE.md
- `Mobile first rule` --semantically_similar_to--> `Design for 360 px first`  [INFERRED] [semantically similar]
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

## Communities (47 total, 7 thin omitted)

### Community 0 - "browser"
Cohesion: 0.22
Nodes (9): if, needs, runs-on, strategy, timeout-minutes, browser, browser, fail-fast (+1 more)

### Community 1 - "seo.ts"
Cohesion: 0.06
Nodes (75): Legal pages, Task 7: other public pages, next, robots(), AboutPage(), generateMetadata(), BlogPage(), generateMetadata() (+67 more)

### Community 2 - "Layout, Header and Motion"
Cohesion: 0.07
Nodes (33): Task 4: motion system, react@19.2.9, react, generateMetadata(), manrope, RootLayout(), viewport, ActionBar() (+25 more)

### Community 3 - "Content Model and Access"
Cohesion: 0.08
Nodes (44): Task 2: content model and access, sharp@^0.35.6, payload, sharp, allow(), hiddenExcept(), is(), ownerField() (+36 more)

### Community 4 - "Videos and Generated Types"
Cohesion: 0.07
Nodes (29): Auth, CollectionsWidget, Config, EnquiriesSelect, Enquiry, EnquiryAttempt, EnquiryAttemptsSelect, FaqsSelect (+21 more)

### Community 5 - "@payloadcms/next"
Cohesion: 0.06
Nodes (24): dirname, __filename, nextConfig, @payloadcms/next@3.96.0, @payloadcms/next, importMap, Args, Args (+16 more)

### Community 6 - "@playwright/test"
Cohesion: 0.15
Nodes (4): @playwright/test, widths, contentRoutes, staticRoutes

### Community 7 - "steps"
Cohesion: 0.31
Nodes (9): steps, steps, id, name, run, uses, with, cache (+1 more)

### Community 8 - "RangeOfMotion.tsx"
Cohesion: 0.12
Nodes (17): angleAt(), foot, forearm, hand, head, Joint, joints, point() (+9 more)

### Community 9 - "CLAUDE.md"
Cohesion: 0.19
Nodes (13): Next.js upgrade reminders, This is NOT the Next.js you know, Feature branches only, Git rules, graphify, Owner confirmation before commit or push, Physio website, Project skills (`.claude/skills/`) (+5 more)

### Community 10 - "README.md"
Cohesion: 0.10
Nodes (30): Local development setup, Neon dev branch before use, Neon (hosted, planned), Neon project, PostgreSQL (local), Rules, Neon, Colour journey of sliding sheets (+22 more)

### Community 11 - "Enquiry Form Code"
Cohesion: 0.10
Nodes (35): Honeypot, duplicate and rate-limit checks, Task 8: enquiry form, Enquiry form, Enquiry spam and rate limits, Minimal enquiry data, Trusted x-forwarded-for requirement, clientAddress(), enquiryAction() (+27 more)

### Community 12 - "Portfolio.tsx"
Cohesion: 0.19
Nodes (11): @payloadcms/richtext-lexical@3.96.0, Doctor portfolio, @payloadcms/richtext-lexical, Faq(), Move(), Portfolio(), CountUp(), Props (+3 more)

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
Cohesion: 0.15
Nodes (13): dependencies, cross-env@^7.0.3, graphql@^16.8.1, next@16.5.1, payload@3.96.0, @payloadcms/db-postgres@3.96.0, @payloadcms/ui@3.96.0, react-dom@19.2.9 (+5 more)

### Community 18 - "check"
Cohesion: 0.33
Nodes (6): outputs, runs-on, services, timeout-minutes, check, site_changed

### Community 19 - "devDependencies"
Cohesion: 0.12
Nodes (16): devDependencies, axe-core@4.14.1, eslint@^9.16.0, @playwright/test@1.63.0, prettier@^3.4.2, tsx@4.23.15, @types/react@19.2.14, @types/react-dom@19.2.3 (+8 more)

### Community 20 - "env"
Cohesion: 0.33
Nodes (6): env, DATABASE_URL, PAYLOAD_SECRET, TEST_DATABASE_URL, TOKEN, env

### Community 21 - "NPM Scripts"
Cohesion: 0.17
Nodes (12): scripts, build, dev, generate:importmap, generate:types, lint, payload, seed (+4 more)

### Community 22 - "Package Metadata"
Cohesion: 0.18
Nodes (10): description, @types/node@22.19.9, engines, node, license, name, private, type (+2 more)

### Community 23 - "Vitest Setup"
Cohesion: 0.40
Nodes (4): vite-tsconfig-paths@6.0.5, vitest@4.1.12, vite-tsconfig-paths, vitest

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
Cohesion: 0.23
Nodes (9): generateMetadata(), HomePage(), Approach(), FirstVisit(), Marquee(), Statement(), getHome, getPortfolio (+1 more)

### Community 28 - "Architecture, data and security"
Cohesion: 0.16
Nodes (16): Architecture, data and security, Deny by default access, DPDP compliance, Encrypted backups and monthly restore test, Fully custom React and Node, Guardian consent for under-18 accounts, Login lockout and rate limits, Next.js with Payload decision (+8 more)

### Community 30 - "SEO, accessibility and responsive design"
Cohesion: 0.25
Nodes (8): Blog articles, Design for 360 px first, Fixed bottom bar on phones, Named author, review date and sources on articles, SEO, accessibility and responsive design, Structured data, WCAG 2.2 level AA, Lighthouse CI budgets and axe checks

### Community 31 - "heroSlides.ts"
Cohesion: 0.10
Nodes (24): Hero photo: woman in overhead stretch on dark teal background, Hero cutout: woman in overhead stretch, transparent background, Hero variants: layered, photo banner or slider, Measuring arc signature, HeroSliderFixture(), Arc(), Props, Header() (+16 more)

### Community 33 - "Accordion.tsx"
Cohesion: 0.20
Nodes (9): Button and region accordion instead of details, Task 5: smooth accordion, AccordionFixture(), Accordion(), AccordionItem, Props, Services(), previewUrl() (+1 more)

### Community 34 - "2026-12-14-phase-1-public-site.md"
Cohesion: 0.52
Nodes (6): Phase 1 build plan: public site, Review focus, Task 1: project setup, Task 3: theme, layout and mobile bar, Task 6: home page, Task 9: SEO

### Community 35 - "VideoRail.tsx"
Cohesion: 0.35
Nodes (5): toRailVideos(), RailVideo, VideoRail(), Watch(), toEmbedUrl()

### Community 36 - "a11y.spec.ts"
Cohesion: 0.25
Nodes (3): axeSource, Finding, routes

### Community 37 - "Site map and pages"
Cohesion: 0.20
Nodes (10): About page, Condition service pages, Contact page, Email one-time code login, Home page, Media page, Online booking, Phase 2: patient login, booking, reminders and payments (+2 more)

### Community 38 - "Approach.tsx"
Cohesion: 0.33
Nodes (3): Resistance band photo: older woman doing a seated leg exercise, Hands-on shoulder assessment photo: therapist supporting a raised arm, Illustration()

### Community 39 - "Rules for every task"
Cohesion: 0.14
Nodes (17): Content shows without JavaScript, Mobile first rule, No real patient data rule, Obvious placeholders rule, Performance budgets, Rules, Mobile performance targets, Performance and low-end mobile (+9 more)

### Community 40 - "enquiry.spec.ts"
Cohesion: 0.47
Nodes (4): addr(), fill(), mobile(), octet()

### Community 43 - "render-spine.mjs"
Cohesion: 0.50
Nodes (3): Glass spine sprite strip: 24 rotated views of teal lumbar vertebrae, Glass spine, frames

## Knowledge Gaps
- **13 isolated node(s):** `Neon dev branch before use`, `Colour journey of sliding sheets`, `Glass and soft shadows`, `SHA-256 repository object format`, `Self-reported entries labelled` (+8 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 269 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **7 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Task 1: project setup` connect `2026-12-14-phase-1-public-site.md` to `dotenv`, `Content Model and Access`, `@playwright/test`, `CLAUDE.md`, `ci.yml`, `Package Metadata`, `Vitest Setup`?**
  _High betweenness centrality (0.158) - this node is a cross-community bridge._
- **What connects `Neon dev branch before use`, `Colour journey of sliding sheets`, `Glass and soft shadows` to the rest of the system?**
  _13 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `seo.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.06019766397124888 - nodes in this community are weakly interconnected._
- **Why does `next` connect `seo.ts` to `Accordion.tsx`, `Layout, Header and Motion`, `VideoRail.tsx`, `Content Model and Access`, `@payloadcms/next`, `Approach.tsx`, `Enquiry Form Code`, `Portfolio.tsx`, `Runtime Dependencies`, `Package Metadata`, `heroSlides.ts`?**
  _High betweenness centrality (0.141) - this node is a cross-community bridge._
- **Should `Layout, Header and Motion` be split into smaller, more focused modules?**
  _Cohesion score 0.06666666666666667 - nodes in this community are weakly interconnected._
- **Why does `@playwright/test` connect `@playwright/test` to `dotenv`, `a11y.spec.ts`, `enquiry.spec.ts`, `booking.spec.ts`, `seo.spec.ts`, `render-spine.mjs`, `accordion.spec.ts`, `inner.spec.ts`, `wow.spec.ts`, `devDependencies`, `Package Metadata`?**
  _High betweenness centrality (0.097) - this node is a cross-community bridge._
- **Should `Content Model and Access` be split into smaller, more focused modules?**
  _Cohesion score 0.08367254635911352 - nodes in this community are weakly interconnected._