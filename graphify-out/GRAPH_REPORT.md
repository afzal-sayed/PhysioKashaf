# Graph Report - Physio-website  (2026-12-23)

## Corpus Check
- 162 files · ~43,166 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: (none) 5, .scss 1, .ico 1)

## Summary
- 750 nodes · 1557 edges · 34 communities (32 shown, 2 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 63 edges (avg confidence: 0.9)
- Token cost: 182,460 input · 0 output

## Graph Freshness
- Built from commit: `48cae2c3`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- browser
- Inner Pages
- Layout, Header and Motion
- Content Model and Access
- Videos and Generated Types
- Payload Admin and API
- Browser Tests and Tools
- steps
- Range of Motion and Body Figure
- Hero Banner and Slider
- Seed Content and Local Setup
- Enquiry Form Code
- Docker Template (Outdated)
- ci.yml
- TypeScript Config
- postgres
- Architecture, data and security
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
- Rules
- spec.md
- CLAUDE.md
- 2026-12-14-phase-1-public-site.md
- placeholder.ts
- Statement.tsx

## God Nodes (most connected - your core abstractions)
1. `payload` - 31 edges
2. `next` - 30 edges
3. `getPractice` - 27 edges
4. `PageShell()` - 20 edges
5. `HomePage()` - 19 edges
6. `pageTitle()` - 17 edges
7. `compilerOptions` - 17 edges
8. `react` - 16 edges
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

## Communities (34 total, 2 thin omitted)

### Community 0 - "browser"
Cohesion: 0.22
Nodes (9): if, needs, runs-on, strategy, timeout-minutes, browser, browser, fail-fast (+1 more)

### Community 1 - "Inner Pages"
Cohesion: 0.05
Nodes (69): About page, Blog articles, Condition service pages, Contact page, Home page, Legal pages, Media page, Site map and pages (+61 more)

### Community 2 - "Layout, Header and Motion"
Cohesion: 0.09
Nodes (27): Task 4: motion system, react, ContactPage(), generateMetadata(), manrope, RootLayout(), viewport, ActionBar() (+19 more)

### Community 3 - "Content Model and Access"
Cohesion: 0.08
Nodes (46): Task 2: content model and access, sharp@^0.35.6, Minimal enquiry data, payload, sharp, allow(), hiddenExcept(), is() (+38 more)

### Community 4 - "Videos and Generated Types"
Cohesion: 0.05
Nodes (36): Video player loads only on tap, RailVideo, VideoRail(), toEmbedUrl(), Auth, CollectionsWidget, Config, EnquiriesSelect (+28 more)

### Community 5 - "Payload Admin and API"
Cohesion: 0.06
Nodes (24): @payloadcms/next@3.96.0, @payloadcms/ui@3.96.0, @payloadcms/next, @payloadcms/ui, importMap, Args, Args, GET (+16 more)

### Community 6 - "Browser Tests and Tools"
Cohesion: 0.06
Nodes (19): Button and region accordion instead of details, Task 5: smooth accordion, Glass spine sprite strip: 24 rotated views of teal lumbar vertebrae, Glass spine, @playwright/test, frames, AccordionItem, Props (+11 more)

### Community 7 - "steps"
Cohesion: 0.31
Nodes (9): steps, steps, id, name, run, uses, with, cache (+1 more)

### Community 8 - "Range of Motion and Body Figure"
Cohesion: 0.08
Nodes (23): body, BodyFigure(), right, areas, BodyMap(), outline(), angleAt(), foot (+15 more)

### Community 9 - "Hero Banner and Slider"
Cohesion: 0.08
Nodes (28): Resistance band photo: older woman doing a seated leg exercise, Hero photo: woman in overhead stretch on dark teal background, Hero cutout: woman in overhead stretch, transparent background, Hero variants: layered, photo banner or slider, Measuring arc signature, HeroSliderFixture(), Arc(), Props (+20 more)

### Community 10 - "Seed Content and Local Setup"
Cohesion: 0.10
Nodes (29): Local development setup, Neon dev branch before use, Neon (hosted, planned), Neon project, PostgreSQL (local), Rules, Honeypot, duplicate and rate-limit checks, Neon (+21 more)

### Community 11 - "Enquiry Form Code"
Cohesion: 0.14
Nodes (15): Task 8: enquiry form, clientAddress(), enquiryAction(), submitEnquiry(), sendSafely(), EnquiryResult, keyFor(), MAX_ATTEMPTS_PER_HOUR (+7 more)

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

### Community 16 - "Architecture, data and security"
Cohesion: 0.13
Nodes (19): Architecture, data and security, Deny by default access, DPDP compliance, Email one-time code login, Encrypted backups and monthly restore test, Fully custom React and Node, Guardian consent for under-18 accounts, Login lockout and rate limits (+11 more)

### Community 17 - "Runtime Dependencies"
Cohesion: 0.15
Nodes (13): dependencies, cross-env@^7.0.3, graphql@^16.8.1, next@16.5.1, payload@3.96.0, @payloadcms/db-postgres@3.96.0, @payloadcms/richtext-lexical@3.96.0, react@19.2.9 (+5 more)

### Community 18 - "check"
Cohesion: 0.33
Nodes (6): outputs, runs-on, services, timeout-minutes, check, site_changed

### Community 19 - "Development Dependencies"
Cohesion: 0.12
Nodes (16): devDependencies, eslint@^9.16.0, jsdom@28.0.0, @playwright/test@1.63.0, prettier@^3.4.2, @testing-library/react@16.3.0, @types/node@22.19.9, @types/react@19.2.14 (+8 more)

### Community 20 - "env"
Cohesion: 0.33
Nodes (6): env, DATABASE_URL, PAYLOAD_SECRET, TEST_DATABASE_URL, TOKEN, env

### Community 21 - "NPM Scripts"
Cohesion: 0.15
Nodes (13): scripts, build, dev, devsafe, generate:importmap, generate:types, lint, payload (+5 more)

### Community 22 - "Package Metadata"
Cohesion: 0.17
Nodes (11): description, tsx@4.23.15, typescript@5.7.3, engines, node, license, name, type (+3 more)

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

### Community 27 - "Rules"
Cohesion: 0.13
Nodes (17): Content shows without JavaScript, Mobile first rule, No real patient data rule, Obvious placeholders rule, Performance budgets, Rules, Design for 360 px first, Mobile performance targets (+9 more)

### Community 28 - "spec.md"
Cohesion: 0.16
Nodes (16): Build phases and launch checks, Goals, scope and assumptions, Named author, review date and sources on articles, Patient data access logging, Patient portal, Patient portal and admin panel, Performance and low-end mobile, Phase 1: public site and admin content (+8 more)

### Community 30 - "CLAUDE.md"
Cohesion: 0.19
Nodes (13): Next.js upgrade reminders, This is NOT the Next.js you know, Feature branches only, Git rules, graphify, Owner confirmation before commit or push, Physio website, Project skills (`.claude/skills/`) (+5 more)

### Community 31 - "2026-12-14-phase-1-public-site.md"
Cohesion: 0.43
Nodes (7): Fixed bottom bar on phones, Phase 1 build plan: public site, Review focus, Task 1: project setup, Task 3: theme, layout and mobile bar, Task 6: home page, Task 9: SEO

### Community 32 - "placeholder.ts"
Cohesion: 0.15
Nodes (11): dirname, __filename, nextConfig, dotenv@16.4.7, Hands-on shoulder assessment photo: therapist supporting a raised arm, dotenv, img(), lexical() (+3 more)

## Knowledge Gaps
- **13 isolated node(s):** `Feature branches only`, `Obvious placeholders rule`, `Neon dev branch before use`, `Colour journey of sliding sheets`, `Glass and soft shadows` (+8 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 264 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Task 1: project setup` connect `2026-12-14-phase-1-public-site.md` to `Content Model and Access`, `Browser Tests and Tools`, `ci.yml`, `Package Metadata`, `Vitest Setup`, `CLAUDE.md`?**
  _High betweenness centrality (0.182) - this node is a cross-community bridge._
- **What connects `Feature branches only`, `Obvious placeholders rule`, `Neon dev branch before use` to the rest of the system?**
  _13 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Inner Pages` be split into smaller, more focused modules?**
  _Cohesion score 0.053189577717879605 - nodes in this community are weakly interconnected._
- **Why does `next` connect `Inner Pages` to `placeholder.ts`, `Layout, Header and Motion`, `Content Model and Access`, `Videos and Generated Types`, `Payload Admin and API`, `Hero Banner and Slider`, `Enquiry Form Code`, `Runtime Dependencies`, `Package Metadata`?**
  _High betweenness centrality (0.121) - this node is a cross-community bridge._
- **Should `Layout, Header and Motion` be split into smaller, more focused modules?**
  _Cohesion score 0.08687943262411348 - nodes in this community are weakly interconnected._
- **Why does `react` connect `Layout, Header and Motion` to `Inner Pages`, `Videos and Generated Types`, `Payload Admin and API`, `Browser Tests and Tools`, `Range of Motion and Body Figure`, `Hero Banner and Slider`, `Enquiry Form Code`, `Runtime Dependencies`, `Package Metadata`?**
  _High betweenness centrality (0.093) - this node is a cross-community bridge._
- **Should `Content Model and Access` be split into smaller, more focused modules?**
  _Cohesion score 0.07971014492753623 - nodes in this community are weakly interconnected._