# Graph Report - Physio-website  (2026-12-24)

## Corpus Check
- 175 files · ~49,843 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: (none) 5, .scss 1, .ico 1)

## Summary
- 817 nodes · 1815 edges · 35 communities (33 shown, 2 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 63 edges (avg confidence: 0.9)
- Token cost: 182,460 input · 0 output

## Graph Freshness
- Built from commit: `5085e017`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- browser
- seo.ts
- Layout, Header and Motion
- Content Model and Access
- Videos and Generated Types
- Payload Admin and API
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
- Development Dependencies
- env
- NPM Scripts
- Package Metadata
- Vitest Setup
- on
- Prettier Config
- ESLint Config
- (site)/page.tsx
- Architecture, data and security
- Task 10: release gates and deployment
- Performance and low-end mobile
- dotenv
- 2026-12-14-phase-1-public-site.md
- Rules for every task

## God Nodes (most connected - your core abstractions)
1. `next` - 36 edges
2. `payload` - 33 edges
3. `getPractice` - 33 edges
4. `PageShell()` - 24 edges
5. `pageMetadata()` - 24 edges
6. `HomePage()` - 21 edges
7. `compilerOptions` - 17 edges
8. `@playwright/test` - 17 edges
9. `Reveal()` - 16 edges
10. `Task 2: content model and access` - 16 edges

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

## Communities (35 total, 2 thin omitted)

### Community 0 - "browser"
Cohesion: 0.22
Nodes (9): if, needs, runs-on, strategy, timeout-minutes, browser, browser, fail-fast (+1 more)

### Community 1 - "seo.ts"
Cohesion: 0.05
Nodes (85): About page, Blog articles, Condition service pages, Contact page, Home page, Legal pages, Media page, Site map and pages (+77 more)

### Community 2 - "Layout, Header and Motion"
Cohesion: 0.06
Nodes (41): Task 4: motion system, Glass spine sprite strip: 24 rotated views of teal lumbar vertebrae, Colour journey of sliding sheets, Cursor effects from one listener, Full-screen phone menu, Glass and soft shadows, Glass spine, Inner page shell (+33 more)

### Community 3 - "Content Model and Access"
Cohesion: 0.08
Nodes (46): Task 2: content model and access, sharp@^0.35.6, payload, sharp, allow(), hiddenExcept(), is(), ownerField() (+38 more)

### Community 4 - "Videos and Generated Types"
Cohesion: 0.05
Nodes (46): Hero photo: woman in overhead stretch on dark teal background, Hero cutout: woman in overhead stretch, transparent background, Hero variants: layered, photo banner or slider, HeroSliderFixture(), Hero(), HeroSlider(), HeroSlideView(), LayeredHero() (+38 more)

### Community 5 - "Payload Admin and API"
Cohesion: 0.06
Nodes (25): dirname, __filename, nextConfig, @payloadcms/next@3.96.0, @payloadcms/next, importMap, Args, Args (+17 more)

### Community 6 - "@playwright/test"
Cohesion: 0.05
Nodes (16): @playwright/test, axeSource, Finding, routes, height(), panel(), addr(), fill() (+8 more)

### Community 7 - "steps"
Cohesion: 0.31
Nodes (9): steps, steps, id, name, run, uses, with, cache (+1 more)

### Community 8 - "RangeOfMotion.tsx"
Cohesion: 0.07
Nodes (24): body, BodyFigure(), right, areas, BodyMap(), outline(), angleAt(), foot (+16 more)

### Community 9 - "CLAUDE.md"
Cohesion: 0.23
Nodes (11): Next.js upgrade reminders, This is NOT the Next.js you know, Feature branches only, Git rules, graphify, Owner confirmation before commit or push, Physio website, Project skills (`.claude/skills/`) (+3 more)

### Community 10 - "README.md"
Cohesion: 0.11
Nodes (26): Local development setup, Neon dev branch before use, Neon (hosted, planned), Neon project, PostgreSQL (local), Rules, GSAP loaded after idle, Neon (+18 more)

### Community 11 - "Enquiry Form Code"
Cohesion: 0.12
Nodes (25): Honeypot, duplicate and rate-limit checks, Task 8: enquiry form, Enquiry form, Enquiry spam and rate limits, Minimal enquiry data, Trusted x-forwarded-for requirement, clientAddress(), enquiryAction() (+17 more)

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
Cohesion: 0.17
Nodes (15): Build phases and launch checks, Fixed bottom bar on phones, Goals, scope and assumptions, Named author, review date and sources on articles, Patient data access logging, Patient portal, Patient portal and admin panel, Phase 1: public site and admin content (+7 more)

### Community 17 - "Runtime Dependencies"
Cohesion: 0.15
Nodes (13): dependencies, cross-env@^7.0.3, graphql@^16.8.1, next@16.5.1, payload@3.96.0, @payloadcms/db-postgres@3.96.0, @payloadcms/ui@3.96.0, react-dom@19.2.9 (+5 more)

### Community 18 - "check"
Cohesion: 0.33
Nodes (6): outputs, runs-on, services, timeout-minutes, check, site_changed

### Community 19 - "Development Dependencies"
Cohesion: 0.12
Nodes (16): devDependencies, axe-core@4.14.1, @playwright/test@1.63.0, prettier@^3.4.2, @testing-library/react@16.3.0, tsx@4.23.15, @types/node@22.19.9, @types/react@19.2.14 (+8 more)

### Community 20 - "env"
Cohesion: 0.33
Nodes (6): env, DATABASE_URL, PAYLOAD_SECRET, TEST_DATABASE_URL, TOKEN, env

### Community 21 - "NPM Scripts"
Cohesion: 0.15
Nodes (13): scripts, build, dev, devsafe, generate:importmap, generate:types, lint, payload (+5 more)

### Community 22 - "Package Metadata"
Cohesion: 0.14
Nodes (13): description, eslint@^9.16.0, jsdom@28.0.0, typescript@5.7.3, engines, node, license, name (+5 more)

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
Cohesion: 0.06
Nodes (37): Button and region accordion instead of details, Task 5: smooth accordion, @payloadcms/richtext-lexical@3.96.0, react@19.2.9, Resistance band photo: older woman doing a seated leg exercise, Hands-on shoulder assessment photo: therapist supporting a raised arm, Doctor portfolio, @payloadcms/richtext-lexical (+29 more)

### Community 28 - "Architecture, data and security"
Cohesion: 0.19
Nodes (13): Architecture, data and security, Deny by default access, DPDP compliance, Email one-time code login, Fully custom React and Node, Guardian consent for under-18 accounts, Next.js with Payload decision, No CDN caching of portal or admin (+5 more)

### Community 30 - "Task 10: release gates and deployment"
Cohesion: 0.25
Nodes (8): Encrypted backups and monthly restore test, Login lockout and rate limits, Staff two-factor authentication, WCAG 2.2 level AA, Lighthouse CI budgets and axe checks, Mumbai-region deployment, Task 10: release gates and deployment, Staff 2FA and enquiry alerts pending

### Community 31 - "Performance and low-end mobile"
Cohesion: 0.33
Nodes (7): Performance budgets, Mobile performance targets, Performance and low-end mobile, Server-rendered cached pages refreshed on publish, Skip heavy animation and sliders, Video player loads only on tap, Motion within the performance budget

### Community 34 - "2026-12-14-phase-1-public-site.md"
Cohesion: 0.52
Nodes (6): Phase 1 build plan: public site, Review focus, Task 1: project setup, Task 3: theme, layout and mobile bar, Task 6: home page, Task 9: SEO

### Community 39 - "Rules for every task"
Cohesion: 0.20
Nodes (11): Content shows without JavaScript, Mobile first rule, No real patient data rule, Obvious placeholders rule, Rules, Design for 360 px first, Animate only transform, opacity and clip-path, Content readable before JavaScript loads (+3 more)

## Knowledge Gaps
- **13 isolated node(s):** `Feature branches only`, `Obvious placeholders rule`, `Neon dev branch before use`, `SHA-256 repository object format`, `DPDP compliance` (+8 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 285 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Task 1: project setup` connect `2026-12-14-phase-1-public-site.md` to `dotenv`, `Content Model and Access`, `@playwright/test`, `CLAUDE.md`, `ci.yml`, `Package Metadata`, `Vitest Setup`?**
  _High betweenness centrality (0.169) - this node is a cross-community bridge._
- **What connects `Feature branches only`, `Obvious placeholders rule`, `Neon dev branch before use` to the rest of the system?**
  _13 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `seo.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.052460949012673154 - nodes in this community are weakly interconnected._
- **Why does `next` connect `seo.ts` to `Layout, Header and Motion`, `Content Model and Access`, `Videos and Generated Types`, `Payload Admin and API`, `RangeOfMotion.tsx`, `Enquiry Form Code`, `Runtime Dependencies`, `Package Metadata`, `(site)/page.tsx`?**
  _High betweenness centrality (0.130) - this node is a cross-community bridge._
- **Should `Layout, Header and Motion` be split into smaller, more focused modules?**
  _Cohesion score 0.057971014492753624 - nodes in this community are weakly interconnected._
- **Why does `@playwright/test` connect `@playwright/test` to `dotenv`, `Layout, Header and Motion`, `Development Dependencies`, `Package Metadata`?**
  _High betweenness centrality (0.090) - this node is a cross-community bridge._
- **Should `Content Model and Access` be split into smaller, more focused modules?**
  _Cohesion score 0.0803312629399586 - nodes in this community are weakly interconnected._