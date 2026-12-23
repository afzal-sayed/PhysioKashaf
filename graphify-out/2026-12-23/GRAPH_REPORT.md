# Graph Report - Physio-website  (2026-12-23)

## Corpus Check
- 161 files · ~39,158 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 700 nodes · 1449 edges · 30 communities (27 shown, 3 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 70 edges (avg confidence: 0.9)
- Token cost: 182,460 input · 0 output

## Community Hubs (Navigation)
- Home Page and Content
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
- README Guide
- Development Dependencies
- Phase 1 Plan
- NPM Scripts
- Package Metadata
- Vitest Setup
- Enquiry Form Rules
- Prettier Config
- ESLint Config
- Other: jsdom@28.0.0
- Other: @types/node@22.19.9

## God Nodes (most connected - your core abstractions)
1. `next` - 30 edges
2. `payload` - 28 edges
3. `getPractice` - 27 edges
4. `PageShell()` - 20 edges
5. `HomePage()` - 19 edges
6. `Task 2: content model and access` - 17 edges
7. `pageTitle()` - 17 edges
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
- `Performance budgets` --semantically_similar_to--> `Mobile performance targets`  [INFERRED] [semantically similar]
  CLAUDE.md → docs/spec.md
- `Content shows without JavaScript` --semantically_similar_to--> `Content readable before JavaScript loads`  [INFERRED] [semantically similar]
  CLAUDE.md → docs/superpowers/plans/2026-12-14-phase-1-public-site.md

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Enquiry submission and abuse protection** — src_components_enquiryform, src_app_site_actions_enquiry, src_lib_enquiryschema, src_lib_enquiry, src_collections_enquiries, src_collections_enquiryattempts, readme_enquiry_spam_and_rate_limits [INFERRED 0.95]
- **Motion policy across docs** — docs_superpowers_plans_2026_12_14_phase_1_public_site_animate_only_transform_opacity_and_clip_path, docs_superpowers_plans_2026_12_14_phase_1_public_site_motion_within_the_performance_budget, docs_superpowers_plans_2026_12_14_phase_1_public_site_motion_can_be_turned_off, docs_superpowers_plans_2026_12_14_phase_1_public_site_content_readable_before_javascript_loads, readme_css_scroll_driven_animations_without_an_animation_library [INFERRED 0.85]
- **Patient data protection rules** — docs_spec_deny_by_default_access, docs_spec_staff_two_factor_authentication, docs_spec_login_lockout_and_rate_limits, docs_spec_patient_data_access_logging, docs_spec_encrypted_backups_and_monthly_restore_test, docs_spec_guardian_consent_for_under_18_accounts, docs_spec_dpdp_compliance, docs_spec_no_cdn_caching_of_portal_or_admin [EXTRACTED 1.00]

## Communities (30 total, 3 thin omitted)

### Community 0 - "Home Page and Content"
Cohesion: 0.07
Nodes (40): Button and region accordion instead of details, Task 5: smooth accordion, Task 6: home page, @payloadcms/richtext-lexical@3.96.0, Doctor portfolio, @payloadcms/richtext-lexical, AccordionFixture(), HomePage() (+32 more)

### Community 1 - "Inner Pages"
Cohesion: 0.08
Nodes (42): About page, Blog articles, Condition service pages, Contact page, Home page, Legal pages, Media page, Named author, review date and sources on articles (+34 more)

### Community 2 - "Layout, Header and Motion"
Cohesion: 0.07
Nodes (34): Fixed bottom bar on phones, Task 3: theme, layout and mobile bar, Task 4: motion system, react@19.2.9, Cursor effects from one listener, Measuring arc signature, react, generateMetadata() (+26 more)

### Community 3 - "Content Model and Access"
Cohesion: 0.11
Nodes (29): Deny by default access, Task 2: content model and access, sharp@^0.35.6, Anonymous visitors read published content only, payload, sharp, isStaff(), publishedOrStaff() (+21 more)

### Community 4 - "Videos and Generated Types"
Cohesion: 0.06
Nodes (39): Video player loads only on tap, toRailVideos(), RailVideo, VideoRail(), Watch(), toEmbedUrl(), Auth, CollectionsWidget (+31 more)

### Community 5 - "Payload Admin and API"
Cohesion: 0.07
Nodes (18): dirname, __filename, nextConfig, @payloadcms/next@3.96.0, @payloadcms/next, importMap, Args, Args (+10 more)

### Community 6 - "Browser Tests and Tools"
Cohesion: 0.06
Nodes (16): Glass spine sprite strip: 24 rotated views of teal lumbar vertebrae, Glass spine, @playwright/test, frames, height(), panel(), addr(), fill() (+8 more)

### Community 7 - "CI Workflow"
Cohesion: 0.06
Nodes (31): env, runs-on, services, steps, CI, DATABASE_URL, PAYLOAD_SECRET, POSTGRES_DB (+23 more)

### Community 8 - "Range of Motion and Body Figure"
Cohesion: 0.08
Nodes (20): body, right, outline(), angleAt(), foot, forearm, hand, head (+12 more)

### Community 9 - "Hero Banner and Slider"
Cohesion: 0.15
Nodes (18): Hero photo: woman in overhead stretch on dark teal background, Hero cutout: woman in overhead stretch, transparent background, Hero variants: layered, photo banner or slider, HeroSliderFixture(), Hero(), HeroSlider(), HeroSlideView(), LayeredHero() (+10 more)

### Community 10 - "Seed Content and Local Setup"
Cohesion: 0.12
Nodes (17): No real patient data rule, Local development setup, Neon dev branch before use, Neon (hosted, planned), Neon project, PostgreSQL (local), Rules, Neon (+9 more)

### Community 11 - "Enquiry Form Code"
Cohesion: 0.14
Nodes (14): clientAddress(), enquiryAction(), submitEnquiry(), sendSafely(), EnquiryResult, keyFor(), MAX_ATTEMPTS_PER_HOUR, processEnquiry() (+6 more)

### Community 12 - "Docker Template (Outdated)"
Cohesion: 0.09
Nodes (21): driver, command, image, logging, ports, volumes, command, depends_on (+13 more)

### Community 13 - "Spec: SEO, Accessibility, Performance"
Cohesion: 0.13
Nodes (20): Performance budgets, Build phases and launch checks, Goals, scope and assumptions, Mobile performance targets, Patient data access logging, Patient portal, Patient portal and admin panel, Performance and low-end mobile (+12 more)

### Community 14 - "TypeScript Config"
Cohesion: 0.10
Nodes (20): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+12 more)

### Community 15 - "Project Rules"
Cohesion: 0.15
Nodes (17): Next.js upgrade reminders, This is NOT the Next.js you know, Feature branches only, Git rules, graphify, Mobile first rule, Obvious placeholders rule, Owner confirmation before commit or push (+9 more)

### Community 16 - "Architecture, Phases and Security"
Cohesion: 0.15
Nodes (17): Architecture, data and security, DPDP compliance, Email one-time code login, Encrypted backups and monthly restore test, Fully custom React and Node, Guardian consent for under-18 accounts, Login lockout and rate limits, Next.js with Payload decision (+9 more)

### Community 17 - "Runtime Dependencies"
Cohesion: 0.12
Nodes (15): dependencies, cross-env@^7.0.3, dotenv@16.4.7, graphql@^16.8.1, next@16.5.1, payload@3.96.0, @payloadcms/db-postgres@3.96.0, @payloadcms/ui@3.96.0 (+7 more)

### Community 18 - "README Guide"
Cohesion: 0.19
Nodes (16): Colour journey of sliding sheets, Commands, Database hosting, Editing the home page in the admin, Full-screen phone menu, Glass and soft shadows, Inner page shell, Known gaps (+8 more)

### Community 19 - "Development Dependencies"
Cohesion: 0.14
Nodes (14): devDependencies, eslint@^9.16.0, @playwright/test@1.63.0, prettier@^3.4.2, tsx@4.23.15, @types/react@19.2.14, @types/react-dom@19.2.3, typescript@5.7.3 (+6 more)

### Community 20 - "Phase 1 Plan"
Cohesion: 0.23
Nodes (12): Content shows without JavaScript, Structured data, Animate only transform, opacity and clip-path, Content readable before JavaScript loads, Illustrative image label, Motion can be turned off, Phase 1 build plan: public site, Review focus (+4 more)

### Community 21 - "NPM Scripts"
Cohesion: 0.15
Nodes (13): scripts, build, dev, devsafe, generate:importmap, generate:types, lint, payload (+5 more)

### Community 22 - "Package Metadata"
Cohesion: 0.20
Nodes (9): description, @testing-library/react@16.3.0, engines, node, license, name, type, version (+1 more)

### Community 23 - "Vitest Setup"
Cohesion: 0.29
Nodes (6): vite-tsconfig-paths@6.0.5, @vitejs/plugin-react@4.5.2, vitest@4.0.18, vite-tsconfig-paths, @vitejs/plugin-react, vitest

### Community 24 - "Enquiry Form Rules"
Cohesion: 0.50
Nodes (5): Honeypot, duplicate and rate-limit checks, Enquiry form, Enquiry spam and rate limits, Minimal enquiry data, Trusted x-forwarded-for requirement

### Community 25 - "Prettier Config"
Cohesion: 0.40
Nodes (4): printWidth, semi, singleQuote, trailingComma

### Community 26 - "ESLint Config"
Cohesion: 0.50
Nodes (3): eslintConfig, eslint-config-next@16.5.1, eslint-config-next

## Knowledge Gaps
- **13 isolated node(s):** `Obvious placeholders rule`, `Feature branches only`, `Colour journey of sliding sheets`, `Glass and soft shadows`, `SHA-256 repository object format` (+8 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 252 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **3 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Task 1: project setup` connect `Phase 1 Plan` to `Content Model and Access`, `Browser Tests and Tools`, `CI Workflow`, `Project Rules`, `Runtime Dependencies`, `Package Metadata`, `Vitest Setup`?**
  _High betweenness centrality (0.148) - this node is a cross-community bridge._
- **What connects `Obvious placeholders rule`, `Feature branches only`, `Colour journey of sliding sheets` to the rest of the system?**
  _13 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Home Page and Content` be split into smaller, more focused modules?**
  _Cohesion score 0.06526806526806526 - nodes in this community are weakly interconnected._
- **Why does `next` connect `Inner Pages` to `Home Page and Content`, `Layout, Header and Motion`, `Content Model and Access`, `Videos and Generated Types`, `Payload Admin and API`, `Hero Banner and Slider`, `Seed Content and Local Setup`, `Enquiry Form Code`, `Runtime Dependencies`, `Package Metadata`?**
  _High betweenness centrality (0.131) - this node is a cross-community bridge._
- **Should `Inner Pages` be split into smaller, more focused modules?**
  _Cohesion score 0.07987711213517665 - nodes in this community are weakly interconnected._
- **Why does `react` connect `Layout, Header and Motion` to `Home Page and Content`, `Inner Pages`, `Videos and Generated Types`, `Payload Admin and API`, `Range of Motion and Body Figure`, `Hero Banner and Slider`, `Enquiry Form Code`, `Package Metadata`?**
  _High betweenness centrality (0.097) - this node is a cross-community bridge._
- **Should `Layout, Header and Motion` be split into smaller, more focused modules?**
  _Cohesion score 0.07142857142857142 - nodes in this community are weakly interconnected._