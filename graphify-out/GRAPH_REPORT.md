# Graph Report - Physio-website  (2026-12-23)

## Corpus Check
- 160 files · ~41,859 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 6 file(s) not represented in the graph (top: (none) 4, .scss 1, .env 1)

## Summary
- 727 nodes · 1521 edges · 33 communities (30 shown, 3 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 63 edges (avg confidence: 0.9)
- Token cost: 182,460 input · 0 output

## Graph Freshness
- Built from commit: `53924318`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Accordion.tsx
- Inner Pages
- Layout, Header and Motion
- Content Model and Access
- Videos and Generated Types
- Payload Admin and API
- Browser Tests and Tools
- CI Workflow
- Range of Motion and Body Figure
- Hero Banner and Slider
- Seed Content and Local Setup
- Enquiry Form Code
- Docker Template (Outdated)
- Spec: SEO, Accessibility, Performance
- TypeScript Config
- Project Rules
- Architecture, Phases and Security
- Runtime Dependencies
- Services.tsx
- Development Dependencies
- Phase 1 Plan
- NPM Scripts
- Package Metadata
- Vitest Setup
- Reveal
- Prettier Config
- ESLint Config
- SEO, accessibility and responsive design
- Performance and low-end mobile
- Statement.tsx
- Portfolio.tsx
- dotenv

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
- `Performance budgets` --semantically_similar_to--> `Mobile performance targets`  [INFERRED] [semantically similar]
  CLAUDE.md → docs/spec.md
- `Mobile first rule` --semantically_similar_to--> `Design for 360 px first`  [INFERRED] [semantically similar]
  CLAUDE.md → docs/spec.md
- `Content shows without JavaScript` --semantically_similar_to--> `Content readable before JavaScript loads`  [INFERRED] [semantically similar]
  CLAUDE.md → docs/superpowers/plans/2026-12-14-phase-1-public-site.md

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Patient data protection rules** — docs_spec_deny_by_default_access, docs_spec_staff_two_factor_authentication, docs_spec_login_lockout_and_rate_limits, docs_spec_patient_data_access_logging, docs_spec_encrypted_backups_and_monthly_restore_test, docs_spec_guardian_consent_for_under_18_accounts, docs_spec_dpdp_compliance, docs_spec_no_cdn_caching_of_portal_or_admin [EXTRACTED 1.00]
- **Motion policy across docs** — docs_superpowers_plans_2026_12_14_phase_1_public_site_animate_only_transform_opacity_and_clip_path, docs_superpowers_plans_2026_12_14_phase_1_public_site_motion_within_the_performance_budget, docs_superpowers_plans_2026_12_14_phase_1_public_site_motion_can_be_turned_off, docs_superpowers_plans_2026_12_14_phase_1_public_site_content_readable_before_javascript_loads, readme_css_scroll_driven_animations_without_an_animation_library [INFERRED 0.85]
- **Enquiry submission and abuse protection** — src_components_enquiryform, src_app_site_actions_enquiry, src_lib_enquiryschema, src_lib_enquiry, src_collections_enquiries, src_collections_enquiryattempts, readme_enquiry_spam_and_rate_limits [INFERRED 0.95]

## Communities (33 total, 3 thin omitted)

### Community 0 - "Accordion.tsx"
Cohesion: 0.24
Nodes (8): Button and region accordion instead of details, Task 5: smooth accordion, AccordionFixture(), Accordion(), AccordionItem, Props, Faq(), Faq

### Community 1 - "Inner Pages"
Cohesion: 0.07
Nodes (60): About page, Blog articles, Condition service pages, Contact page, Home page, Legal pages, Media page, Site map and pages (+52 more)

### Community 2 - "Layout, Header and Motion"
Cohesion: 0.07
Nodes (33): Task 4: motion system, Measuring arc signature, next, react, generateMetadata(), manrope, RootLayout(), viewport (+25 more)

### Community 3 - "Content Model and Access"
Cohesion: 0.08
Nodes (45): Task 2: content model and access, sharp@^0.35.6, payload, sharp, allow(), hiddenExcept(), is(), ownerField() (+37 more)

### Community 4 - "Videos and Generated Types"
Cohesion: 0.06
Nodes (30): Auth, CollectionsWidget, Config, EnquiriesSelect, Enquiry, EnquiryAttempt, EnquiryAttemptsSelect, FaqsSelect (+22 more)

### Community 5 - "Payload Admin and API"
Cohesion: 0.05
Nodes (26): dirname, __filename, nextConfig, @payloadcms/ui@3.96.0, @payloadcms/next, @payloadcms/ui, importMap, Args (+18 more)

### Community 6 - "Browser Tests and Tools"
Cohesion: 0.07
Nodes (16): @playwright/test@1.63.0, Glass spine sprite strip: 24 rotated views of teal lumbar vertebrae, Glass spine, @playwright/test, frames, height(), panel(), addr() (+8 more)

### Community 7 - "CI Workflow"
Cohesion: 0.06
Nodes (31): env, runs-on, services, steps, CI, DATABASE_URL, PAYLOAD_SECRET, POSTGRES_DB (+23 more)

### Community 8 - "Range of Motion and Body Figure"
Cohesion: 0.08
Nodes (23): body, BodyFigure(), right, areas, BodyMap(), outline(), angleAt(), foot (+15 more)

### Community 9 - "Hero Banner and Slider"
Cohesion: 0.14
Nodes (19): Resistance band photo: older woman doing a seated leg exercise, Hero photo: woman in overhead stretch on dark teal background, Hero cutout: woman in overhead stretch, transparent background, Hero variants: layered, photo banner or slider, HeroSliderFixture(), Hero(), HeroSlider(), HeroSlideView() (+11 more)

### Community 10 - "Seed Content and Local Setup"
Cohesion: 0.09
Nodes (32): No real patient data rule, Local development setup, Neon dev branch before use, Neon (hosted, planned), Neon project, PostgreSQL (local), Rules, Neon (+24 more)

### Community 11 - "Enquiry Form Code"
Cohesion: 0.12
Nodes (19): Honeypot, duplicate and rate-limit checks, Enquiry form, Enquiry spam and rate limits, Minimal enquiry data, Trusted x-forwarded-for requirement, clientAddress(), enquiryAction(), submitEnquiry() (+11 more)

### Community 12 - "Docker Template (Outdated)"
Cohesion: 0.09
Nodes (21): driver, command, image, logging, ports, volumes, command, depends_on (+13 more)

### Community 13 - "Spec: SEO, Accessibility, Performance"
Cohesion: 0.23
Nodes (11): Build phases and launch checks, Goals, scope and assumptions, Patient data access logging, Patient portal, Patient portal and admin panel, Phase 1: public site and admin content, Phase 3: progress, exercise plans and access logs, Physiotherapy website: structure and build spec (+3 more)

### Community 14 - "TypeScript Config"
Cohesion: 0.10
Nodes (20): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+12 more)

### Community 15 - "Project Rules"
Cohesion: 0.17
Nodes (15): Next.js upgrade reminders, This is NOT the Next.js you know, Feature branches only, Git rules, graphify, Obvious placeholders rule, Owner confirmation before commit or push, Physio website (+7 more)

### Community 16 - "Architecture, Phases and Security"
Cohesion: 0.13
Nodes (19): Architecture, data and security, Deny by default access, DPDP compliance, Email one-time code login, Encrypted backups and monthly restore test, Fully custom React and Node, Guardian consent for under-18 accounts, Login lockout and rate limits (+11 more)

### Community 17 - "Runtime Dependencies"
Cohesion: 0.14
Nodes (14): dependencies, cross-env@^7.0.3, graphql@^16.8.1, next@16.5.1, payload@3.96.0, @payloadcms/db-postgres@3.96.0, @payloadcms/next@3.96.0, @payloadcms/richtext-lexical@3.96.0 (+6 more)

### Community 18 - "Services.tsx"
Cohesion: 0.27
Nodes (5): Services(), Props, previewUrl(), Media, Service

### Community 19 - "Development Dependencies"
Cohesion: 0.13
Nodes (15): devDependencies, eslint@^9.16.0, jsdom@28.0.0, prettier@^3.4.2, tsx@4.23.15, @types/node@22.19.9, @types/react@19.2.14, @types/react-dom@19.2.3 (+7 more)

### Community 20 - "Phase 1 Plan"
Cohesion: 0.23
Nodes (13): Content shows without JavaScript, Animate only transform, opacity and clip-path, Content readable before JavaScript loads, Illustrative image label, Motion can be turned off, Phase 1 build plan: public site, Review focus, Rules for every task (+5 more)

### Community 21 - "NPM Scripts"
Cohesion: 0.15
Nodes (13): scripts, build, dev, devsafe, generate:importmap, generate:types, lint, payload (+5 more)

### Community 22 - "Package Metadata"
Cohesion: 0.17
Nodes (11): description, @testing-library/react@16.3.0, typescript@5.7.3, engines, node, license, name, type (+3 more)

### Community 23 - "Vitest Setup"
Cohesion: 0.29
Nodes (6): vite-tsconfig-paths@6.0.5, @vitejs/plugin-react@4.5.2, vitest@4.0.18, vite-tsconfig-paths, @vitejs/plugin-react, vitest

### Community 24 - "Reveal"
Cohesion: 0.33
Nodes (4): Approach(), Illustration(), Props, Reveal()

### Community 25 - "Prettier Config"
Cohesion: 0.40
Nodes (4): printWidth, semi, singleQuote, trailingComma

### Community 26 - "ESLint Config"
Cohesion: 0.50
Nodes (3): eslintConfig, eslint-config-next@16.5.1, eslint-config-next

### Community 27 - "SEO, accessibility and responsive design"
Cohesion: 0.25
Nodes (8): Mobile first rule, Design for 360 px first, Fixed bottom bar on phones, Named author, review date and sources on articles, SEO, accessibility and responsive design, Structured data, WCAG 2.2 level AA, Lighthouse CI budgets and axe checks

### Community 28 - "Performance and low-end mobile"
Cohesion: 0.33
Nodes (7): Performance budgets, Mobile performance targets, Performance and low-end mobile, Server-rendered cached pages refreshed on publish, Skip heavy animation and sliders, Video player loads only on tap, Motion within the performance budget

### Community 31 - "Portfolio.tsx"
Cohesion: 0.47
Nodes (3): Doctor portfolio, CountUp(), Portfolio

## Knowledge Gaps
- **13 isolated node(s):** `Neon dev branch before use`, `Self-reported entries labelled`, `Staff roles: owner, receptionist, content editor`, `Feature branches only`, `Obvious placeholders rule` (+8 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 256 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **3 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Task 1: project setup` connect `Phase 1 Plan` to `dotenv`, `Content Model and Access`, `Browser Tests and Tools`, `CI Workflow`, `Project Rules`, `Package Metadata`, `Vitest Setup`?**
  _High betweenness centrality (0.143) - this node is a cross-community bridge._
- **What connects `Neon dev branch before use`, `Self-reported entries labelled`, `Staff roles: owner, receptionist, content editor` to the rest of the system?**
  _13 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Inner Pages` be split into smaller, more focused modules?**
  _Cohesion score 0.06522320235231222 - nodes in this community are weakly interconnected._
- **Why does `next` connect `Layout, Header and Motion` to `Accordion.tsx`, `Inner Pages`, `Content Model and Access`, `Payload Admin and API`, `Hero Banner and Slider`, `Enquiry Form Code`, `Runtime Dependencies`, `Services.tsx`, `Package Metadata`, `Reveal`, `Portfolio.tsx`?**
  _High betweenness centrality (0.126) - this node is a cross-community bridge._
- **Should `Layout, Header and Motion` be split into smaller, more focused modules?**
  _Cohesion score 0.06758832565284179 - nodes in this community are weakly interconnected._
- **Why does `react` connect `Layout, Header and Motion` to `Accordion.tsx`, `Inner Pages`, `Payload Admin and API`, `Range of Motion and Body Figure`, `Hero Banner and Slider`, `Runtime Dependencies`, `Package Metadata`, `Reveal`, `Portfolio.tsx`?**
  _High betweenness centrality (0.094) - this node is a cross-community bridge._
- **Should `Content Model and Access` be split into smaller, more focused modules?**
  _Cohesion score 0.08165057067603161 - nodes in this community are weakly interconnected._