# Graph Report - Physio-website  (2026-12-24)

## Corpus Check
- 173 files · ~48,761 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: (none) 5, .scss 1, .ico 1)

## Summary
- 805 nodes · 1765 edges · 45 communities (39 shown, 6 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 63 edges (avg confidence: 0.9)
- Token cost: 182,460 input · 0 output

## Graph Freshness
- Built from commit: `098643f8`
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
- next
- README.md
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
- media/page.tsx
- @payloadcms/richtext-lexical
- Services.tsx
- blog/[slug]/page.tsx
- heroSlides.ts
- Statement.tsx
- 2026-12-14-phase-1-public-site.md
- getPractice
- (site)/page.tsx
- Services.tsx
- a11y.spec.ts
- Rules for every task
- enquiry.spec.ts
- seo.spec.ts
- accordion.spec.ts
- inner.spec.ts
- pages.spec.ts

## God Nodes (most connected - your core abstractions)
1. `next` - 35 edges
2. `payload` - 33 edges
3. `getPractice` - 33 edges
4. `PageShell()` - 24 edges
5. `pageMetadata()` - 24 edges
6. `HomePage()` - 21 edges
7. `compilerOptions` - 17 edges
8. `react` - 16 edges
9. `@playwright/test` - 16 edges
10. `Reveal()` - 16 edges

## Surprising Connections (you probably didn't know these)
- `Task 2: content model and access` --references--> `Practice`  [INFERRED]
  docs/superpowers/plans/2026-12-14-phase-1-public-site.md → src/payload-types.ts
- `Rules` --semantically_similar_to--> `No real patient data rule`  [INFERRED] [semantically similar]
  docs/local-dev.md → CLAUDE.md
- `Content shows without JavaScript` --semantically_similar_to--> `Content readable before JavaScript loads`  [INFERRED] [semantically similar]
  CLAUDE.md → docs/superpowers/plans/2026-12-14-phase-1-public-site.md
- `Content shows without JavaScript` --semantically_similar_to--> `Motion can be turned off`  [INFERRED] [semantically similar]
  CLAUDE.md → docs/superpowers/plans/2026-12-14-phase-1-public-site.md
- `Mobile first rule` --semantically_similar_to--> `Design for 360 px first`  [INFERRED] [semantically similar]
  CLAUDE.md → docs/spec.md

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Patient data protection rules** — docs_spec_deny_by_default_access, docs_spec_staff_two_factor_authentication, docs_spec_login_lockout_and_rate_limits, docs_spec_patient_data_access_logging, docs_spec_encrypted_backups_and_monthly_restore_test, docs_spec_guardian_consent_for_under_18_accounts, docs_spec_dpdp_compliance, docs_spec_no_cdn_caching_of_portal_or_admin [EXTRACTED 1.00]
- **Motion policy across docs** — docs_superpowers_plans_2026_12_14_phase_1_public_site_animate_only_transform_opacity_and_clip_path, docs_superpowers_plans_2026_12_14_phase_1_public_site_motion_within_the_performance_budget, docs_superpowers_plans_2026_12_14_phase_1_public_site_motion_can_be_turned_off, docs_superpowers_plans_2026_12_14_phase_1_public_site_content_readable_before_javascript_loads, readme_css_scroll_driven_animations_without_an_animation_library [INFERRED 0.85]
- **Enquiry submission and abuse protection** — src_components_enquiryform, src_app_site_actions_enquiry, src_lib_enquiryschema, src_lib_enquiry, src_collections_enquiries, src_collections_enquiryattempts, readme_enquiry_spam_and_rate_limits [INFERRED 0.95]

## Communities (45 total, 6 thin omitted)

### Community 0 - "browser"
Cohesion: 0.22
Nodes (9): if, needs, runs-on, strategy, timeout-minutes, browser, browser, fail-fast (+1 more)

### Community 1 - "seo.ts"
Cohesion: 0.12
Nodes (23): robots(), ContactPage(), pages, sitemap(), JsonLd(), getSitemapDocs(), mapsHref(), absolute() (+15 more)

### Community 2 - "Layout, Header and Motion"
Cohesion: 0.07
Nodes (32): Task 4: motion system, Cursor effects from one listener, Doctor portfolio, generateMetadata(), manrope, RootLayout(), viewport, ActionBar() (+24 more)

### Community 3 - "Content Model and Access"
Cohesion: 0.08
Nodes (47): Task 2: content model and access, sharp@^0.35.6, Minimal enquiry data, payload, sharp, allow(), hiddenExcept(), is() (+39 more)

### Community 4 - "Videos and Generated Types"
Cohesion: 0.07
Nodes (29): Auth, CollectionsWidget, Config, EnquiriesSelect, Enquiry, EnquiryAttempt, EnquiryAttemptsSelect, FaqsSelect (+21 more)

### Community 5 - "Payload Admin and API"
Cohesion: 0.05
Nodes (27): dirname, __filename, nextConfig, @payloadcms/next@3.96.0, @payloadcms/ui@3.96.0, @payloadcms/next, @payloadcms/ui, importMap (+19 more)

### Community 6 - "@playwright/test"
Cohesion: 0.13
Nodes (5): Glass spine sprite strip: 24 rotated views of teal lumbar vertebrae, Glass spine, @playwright/test, frames, widths

### Community 7 - "steps"
Cohesion: 0.31
Nodes (9): steps, steps, id, name, run, uses, with, cache (+1 more)

### Community 8 - "RangeOfMotion.tsx"
Cohesion: 0.06
Nodes (29): Resistance band photo: older woman doing a seated leg exercise, Hands-on shoulder assessment photo: therapist supporting a raised arm, Approach(), body, BodyFigure(), right, areas, BodyMap() (+21 more)

### Community 9 - "next"
Cohesion: 0.13
Nodes (15): Colour journey of sliding sheets, Full-screen phone menu, Glass and soft shadows, Inner page shell, Look and feel, Measuring arc signature, next, react (+7 more)

### Community 10 - "README.md"
Cohesion: 0.06
Nodes (46): Next.js upgrade reminders, This is NOT the Next.js you know, Feature branches only, Git rules, graphify, Mobile first rule, No real patient data rule, Obvious placeholders rule (+38 more)

### Community 11 - "Enquiry Form Code"
Cohesion: 0.15
Nodes (14): clientAddress(), enquiryAction(), submitEnquiry(), track(), sendSafely(), EnquiryResult, keyFor(), processEnquiry() (+6 more)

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
Cohesion: 0.06
Nodes (50): Performance budgets, About page, Architecture, data and security, Blog articles, Build phases and launch checks, Condition service pages, Contact page, Deny by default access (+42 more)

### Community 17 - "Runtime Dependencies"
Cohesion: 0.13
Nodes (14): dependencies, cross-env@^7.0.3, dotenv@16.4.7, graphql@^16.8.1, next@16.5.1, payload@3.96.0, @payloadcms/db-postgres@3.96.0, react@19.2.9 (+6 more)

### Community 18 - "check"
Cohesion: 0.33
Nodes (6): outputs, runs-on, services, timeout-minutes, check, site_changed

### Community 19 - "Development Dependencies"
Cohesion: 0.12
Nodes (16): devDependencies, eslint@^9.16.0, jsdom@28.0.0, @playwright/test@1.63.0, prettier@^3.4.2, @testing-library/react@16.3.0, tsx@4.23.15, @types/react-dom@19.2.3 (+8 more)

### Community 20 - "env"
Cohesion: 0.33
Nodes (6): env, DATABASE_URL, PAYLOAD_SECRET, TEST_DATABASE_URL, TOKEN, env

### Community 21 - "NPM Scripts"
Cohesion: 0.15
Nodes (13): scripts, build, dev, devsafe, generate:importmap, generate:types, lint, payload (+5 more)

### Community 22 - "Package Metadata"
Cohesion: 0.14
Nodes (13): description, axe-core@4.14.1, @types/node@22.19.9, @types/react@19.2.14, engines, node, license, name (+5 more)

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

### Community 27 - "media/page.tsx"
Cohesion: 0.25
Nodes (8): MediaPage(), Props, toRailVideos(), RailVideo, VideoRail(), Watch(), toEmbedUrl(), Video

### Community 28 - "@payloadcms/richtext-lexical"
Cohesion: 0.50
Nodes (3): @payloadcms/richtext-lexical@3.96.0, @payloadcms/richtext-lexical, Faq

### Community 30 - "Services.tsx"
Cohesion: 0.31
Nodes (6): Button and region accordion instead of details, Task 5: smooth accordion, AccordionFixture(), Accordion(), AccordionItem, Props

### Community 31 - "blog/[slug]/page.tsx"
Cohesion: 0.15
Nodes (21): BlogPage(), generateMetadata(), PostPage(), Props, metadata, NotFound(), ServicesPage(), generateMetadata() (+13 more)

### Community 32 - "heroSlides.ts"
Cohesion: 0.15
Nodes (17): Hero photo: woman in overhead stretch on dark teal background, Hero cutout: woman in overhead stretch, transparent background, Hero variants: layered, photo banner or slider, HeroSliderFixture(), Hero(), HeroSlider(), HeroSlideView(), LayeredHero() (+9 more)

### Community 34 - "2026-12-14-phase-1-public-site.md"
Cohesion: 0.42
Nodes (8): Phase 1 build plan: public site, Review focus, Task 1: project setup, Task 3: theme, layout and mobile bar, Task 6: home page, Task 7: other public pages, Task 8: enquiry form, Task 9: SEO

### Community 35 - "getPractice"
Cohesion: 0.21
Nodes (15): Legal pages, generateMetadata(), generateMetadata(), generateMetadata(), generateMetadata(), generateMetadata(), generateMetadata(), PrivacyPage() (+7 more)

### Community 36 - "(site)/page.tsx"
Cohesion: 0.25
Nodes (15): AboutPage(), HomePage(), Faq(), Portfolio(), anon, cached(), client(), getFaqs (+7 more)

### Community 37 - "Services.tsx"
Cohesion: 0.27
Nodes (5): Services(), Props, previewUrl(), Media, Service

### Community 38 - "a11y.spec.ts"
Cohesion: 0.25
Nodes (3): axeSource, Finding, routes

### Community 39 - "Rules for every task"
Cohesion: 0.40
Nodes (6): Content shows without JavaScript, Animate only transform, opacity and clip-path, Content readable before JavaScript loads, Illustrative image label, Motion can be turned off, Rules for every task

### Community 40 - "enquiry.spec.ts"
Cohesion: 0.47
Nodes (4): addr(), fill(), mobile(), octet()

## Knowledge Gaps
- **13 isolated node(s):** `Neon dev branch before use`, `Colour journey of sliding sheets`, `Glass and soft shadows`, `SHA-256 repository object format`, `Self-reported entries labelled` (+8 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 281 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **6 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Task 1: project setup` connect `2026-12-14-phase-1-public-site.md` to `Content Model and Access`, `@playwright/test`, `README.md`, `ci.yml`, `Package Metadata`, `Vitest Setup`?**
  _High betweenness centrality (0.171) - this node is a cross-community bridge._
- **What connects `Neon dev branch before use`, `Colour journey of sliding sheets`, `Glass and soft shadows` to the rest of the system?**
  _13 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `seo.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.12096774193548387 - nodes in this community are weakly interconnected._
- **Why does `next` connect `next` to `heroSlides.ts`, `seo.ts`, `Layout, Header and Motion`, `getPractice`, `Content Model and Access`, `Payload Admin and API`, `Services.tsx`, `(site)/page.tsx`, `RangeOfMotion.tsx`, `Enquiry Form Code`, `Runtime Dependencies`, `Package Metadata`, `media/page.tsx`, `Services.tsx`, `blog/[slug]/page.tsx`?**
  _High betweenness centrality (0.125) - this node is a cross-community bridge._
- **Should `Layout, Header and Motion` be split into smaller, more focused modules?**
  _Cohesion score 0.06896551724137931 - nodes in this community are weakly interconnected._
- **Why does `payload` connect `Content Model and Access` to `seo.ts`, `(site)/page.tsx`, `Payload Admin and API`, `README.md`, `Enquiry Form Code`, `Runtime Dependencies`, `Package Metadata`?**
  _High betweenness centrality (0.090) - this node is a cross-community bridge._
- **Should `Content Model and Access` be split into smaller, more focused modules?**
  _Cohesion score 0.07847082494969819 - nodes in this community are weakly interconnected._