# Graph Report - Physio-website  (2027-01-02)

## Corpus Check
- 231 files · ~112,221 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 6 file(s) not represented in the graph (top: (none) 4, .scss 1, .ico 1)

## Summary
- 991 nodes · 2357 edges · 65 communities (55 shown, 10 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 64 edges (avg confidence: 0.9)
- Token cost: 182,460 input · 0 output

## Graph Freshness
- Built from commit: `a1f6b610`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- browser
- getPractice
- (site)/layout.tsx
- Content Model and Access
- Videos and Generated Types
- lib/password.ts
- @playwright/test
- steps
- RangeOfMotion.tsx
- CLAUDE.md
- BodyMap.tsx
- EnquiryForm.tsx
- Site map and pages
- ci.yml
- TypeScript Config
- postgres
- Build phases and launch checks
- Runtime Dependencies
- check
- devDependencies
- env
- NPM Scripts
- dotenv
- spec.md
- on
- Prettier Config
- devDependencies
- Rules for every task
- Architecture, data and security
- vercel.json
- heroSlides.ts
- video.ts
- lib/content.ts
- 2026-12-14-phase-1-public-site.md
- placeholder.ts
- Media
- media/page.tsx
- a11y.spec.ts
- services/[slug]/page.tsx
- Enquiries.ts
- README.md
- enquiry.spec.ts
- seo.spec.ts
- render-spine.mjs
- seo.ts
- (site)/page.tsx
- overrides
- pages.spec.ts
- category/[slug]/page.tsx
- Portfolio.tsx
- importMap.js
- seo.int.spec.ts
- Task 6: home page
- details/page.tsx
- next.config.ts
- @payloadcms/next
- [...slug]/route.ts
- Overview.tsx
- admin.spec.ts
- accordion.spec.ts
- inner.spec.ts
- (payload)/layout.tsx

## God Nodes (most connected - your core abstractions)
1. `payload` - 47 edges
2. `next` - 43 edges
3. `getPractice` - 40 edges
4. `PageShell()` - 28 edges
5. `pageMetadata()` - 28 edges
6. `HomePage()` - 24 edges
7. `@playwright/test` - 24 edges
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

## Communities (65 total, 10 thin omitted)

### Community 0 - "browser"
Cohesion: 0.22
Nodes (9): if, needs, runs-on, strategy, timeout-minutes, browser, browser, fail-fast (+1 more)

### Community 1 - "getPractice"
Cohesion: 0.16
Nodes (22): Legal pages, Task 7: other public pages, AboutPage(), generateMetadata(), generateMetadata(), generateMetadata(), generateMetadata(), metadata (+14 more)

### Community 2 - "(site)/layout.tsx"
Cohesion: 0.07
Nodes (33): GSAP loaded after idle, Task 4: motion system, CSS scroll-driven animations without an animation library, generateMetadata(), manrope, revalidate, RootLayout(), viewport (+25 more)

### Community 3 - "Content Model and Access"
Cohesion: 0.06
Nodes (57): Task 2: content model and access, payload, sharp, vitest, allow(), hiddenExcept(), is(), ownerField() (+49 more)

### Community 4 - "Videos and Generated Types"
Cohesion: 0.05
Nodes (37): Auth, CategoriesSelect, CollectionsWidget, Config, EnquiriesSelect, EnquiryAttempt, EnquiryAttemptsSelect, Faq (+29 more)

### Community 5 - "lib/password.ts"
Cohesion: 0.29
Nodes (8): @payloadcms/ui@3.96.0, @payloadcms/ui, PasswordRules(), requireStrongPassword(), COMMON, passwordProblems(), PasswordRule, passwordRules

### Community 6 - "@playwright/test"
Cohesion: 0.13
Nodes (3): @playwright/test, widths, routes

### Community 7 - "steps"
Cohesion: 0.31
Nodes (9): steps, steps, id, name, run, uses, with, cache (+1 more)

### Community 8 - "RangeOfMotion.tsx"
Cohesion: 0.12
Nodes (17): angleAt(), foot, forearm, hand, head, Joint, joints, point() (+9 more)

### Community 9 - "CLAUDE.md"
Cohesion: 0.17
Nodes (15): Next.js upgrade reminders, This is NOT the Next.js you know, Feature branches only, Git rules, graphify, Mobile first rule, Obvious placeholders rule, Owner confirmation before commit or push (+7 more)

### Community 10 - "BodyMap.tsx"
Cohesion: 0.20
Nodes (7): body, BodyFigure(), right, areas, BodyMap(), outline(), rememberArea()

### Community 11 - "EnquiryForm.tsx"
Cohesion: 0.08
Nodes (36): Measuring arc signature, react, clientAddress(), enquiryAction(), Arc(), Props, EnquiryForm(), track() (+28 more)

### Community 12 - "Site map and pages"
Cohesion: 0.25
Nodes (8): About page, Blog articles, Condition service pages, Contact page, Home page, Media page, Named author, review date and sources on articles, Site map and pages

### Community 13 - "ci.yml"
Cohesion: 0.25
Nodes (7): concurrency, cancel-in-progress, group, jobs, name, permissions, contents

### Community 14 - "TypeScript Config"
Cohesion: 0.10
Nodes (20): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+12 more)

### Community 15 - "postgres"
Cohesion: 0.25
Nodes (8): services, POSTGRES_DB, POSTGRES_PASSWORD, env, image, options, ports, postgres

### Community 16 - "Build phases and launch checks"
Cohesion: 0.33
Nodes (6): Build phases and launch checks, Patient data access logging, Patient portal, Phase 1: public site and admin content, Phase 3: progress, exercise plans and access logs, Pre-launch checklist

### Community 17 - "Runtime Dependencies"
Cohesion: 0.14
Nodes (14): dependencies, cross-env@^7.0.3, graphql@^16.8.1, next@16.5.1, payload@3.96.0, @payloadcms/richtext-lexical@3.96.0, @payloadcms/storage-s3@3.96.0, react@19.2.9 (+6 more)

### Community 18 - "check"
Cohesion: 0.29
Nodes (7): if, outputs, runs-on, services, timeout-minutes, check, site_changed

### Community 19 - "devDependencies"
Cohesion: 0.12
Nodes (14): description, eslint@^9.16.0, prettier@^3.4.2, vite-tsconfig-paths@6.0.5, engines, node, license, name (+6 more)

### Community 20 - "env"
Cohesion: 0.33
Nodes (6): env, DATABASE_URL, PAYLOAD_SECRET, TEST_DATABASE_URL, TOKEN, env

### Community 21 - "NPM Scripts"
Cohesion: 0.14
Nodes (14): scripts, build, build:deploy, check:migrations, dev, generate:importmap, generate:types, lint (+6 more)

### Community 23 - "spec.md"
Cohesion: 0.17
Nodes (15): Performance budgets, Goals, scope and assumptions, Mobile performance targets, Patient portal and admin panel, Performance and low-end mobile, Physiotherapy website: structure and build spec, Self-reported entries labelled, SEO, accessibility and responsive design (+7 more)

### Community 24 - "on"
Cohesion: 0.40
Nodes (5): on, pull_request, push, types, branches

### Community 25 - "Prettier Config"
Cohesion: 0.40
Nodes (4): printWidth, semi, singleQuote, trailingComma

### Community 26 - "devDependencies"
Cohesion: 0.11
Nodes (18): eslintConfig, devDependencies, axe-core@4.14.1, eslint-config-next@16.5.1, @playwright/test@1.63.0, tsx@4.23.15, @types/node@22.19.9, @types/react@19.2.14 (+10 more)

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
Cohesion: 0.14
Nodes (17): Hero photo: woman in overhead stretch on dark teal background, Hero cutout: woman in overhead stretch, transparent background, Hero variants: layered, photo banner or slider, next, HeroSliderFixture(), Hero(), HeroSlider(), HeroSlideView() (+9 more)

### Community 32 - "video.ts"
Cohesion: 0.43
Nodes (3): toEmbedUrl(), YOUTUBE, youtubeId()

### Community 33 - "lib/content.ts"
Cohesion: 0.13
Nodes (19): generateMetadata(), OwnPage(), Props, sitemap(), anon, cached(), getMenu, getPage (+11 more)

### Community 34 - "2026-12-14-phase-1-public-site.md"
Cohesion: 0.36
Nodes (8): Fixed bottom bar on phones, Structured data, Phase 1 build plan: public site, Review focus, Task 1: project setup, Task 3: theme, layout and mobile bar, Task 8: enquiry form, Task 9: SEO

### Community 35 - "placeholder.ts"
Cohesion: 0.20
Nodes (6): before, dir, dirExisted, indexFile, root, run

### Community 36 - "Media"
Cohesion: 0.17
Nodes (12): Button and region accordion instead of details, Task 5: smooth accordion, @payloadcms/richtext-lexical, AccordionFixture(), ServicePage(), Accordion(), AccordionItem, Props (+4 more)

### Community 37 - "media/page.tsx"
Cohesion: 0.28
Nodes (9): MediaPage(), Props, Part(), toRailVideos(), RailVideo, VideoRail(), Watch(), videoData() (+1 more)

### Community 38 - "a11y.spec.ts"
Cohesion: 0.29
Nodes (3): axeSource, Finding, routes

### Community 39 - "services/[slug]/page.tsx"
Cohesion: 0.17
Nodes (16): generateMetadata(), PostPage(), Props, generateMetadata(), Props, Item, MoreLinks(), getPost (+8 more)

### Community 40 - "Enquiries.ts"
Cohesion: 0.07
Nodes (22): @payloadcms/db-postgres@3.96.0, @payloadcms/db-postgres, POST(), Enquiries, frontDesk, cell(), columns, enquiriesCsv() (+14 more)

### Community 41 - "README.md"
Cohesion: 0.07
Nodes (38): No real patient data rule, Local development setup, Neon dev branch before use, Neon (hosted, planned), Neon project, PostgreSQL (local), Rules, Honeypot, duplicate and rate-limit checks (+30 more)

### Community 42 - "enquiry.spec.ts"
Cohesion: 0.47
Nodes (4): addr(), fill(), mobile(), octet()

### Community 45 - "render-spine.mjs"
Cohesion: 0.50
Nodes (3): Glass spine sprite strip: 24 rotated views of teal lumbar vertebrae, Glass spine, frames

### Community 46 - "seo.ts"
Cohesion: 0.21
Nodes (13): robots(), ContactPage(), JsonLd(), mapsHref(), absolute(), breadcrumbData(), clinicData(), context (+5 more)

### Community 47 - "(site)/page.tsx"
Cohesion: 0.24
Nodes (14): generateMetadata(), HomePage(), Approach(), Faq(), Move(), Illustration(), Reveal(), client() (+6 more)

### Community 49 - "overrides"
Cohesion: 0.50
Nodes (4): esbuild, overrides, @esbuild-kit/core-utils, happy-dom

### Community 51 - "category/[slug]/page.tsx"
Cohesion: 0.22
Nodes (14): CategoryPage(), find(), generateMetadata(), Props, BlogPage(), PostList(), getCategories(), getPosts (+6 more)

### Community 52 - "Portfolio.tsx"
Cohesion: 0.26
Nodes (7): Doctor portfolio, Portfolio(), CountUp(), useMotion(), PointerEffects(), Props, Portfolio

### Community 53 - "importMap.js"
Cohesion: 0.22
Nodes (3): importMap, Args, Args

### Community 54 - "seo.int.spec.ts"
Cohesion: 0.20
Nodes (7): Props, Media, blank, photo, post, practice, video

### Community 55 - "Task 6: home page"
Cohesion: 0.32
Nodes (3): Task 6: home page, Marquee(), Statement()

### Community 56 - "details/page.tsx"
Cohesion: 0.31
Nodes (6): DetailsFixture(), review(), Fees(), Reviews(), formatRupees(), Review

### Community 57 - "next.config.ts"
Cohesion: 0.25
Nodes (5): contentPolicy, dirname, __filename, nextConfig, securityHeaders

### Community 58 - "@payloadcms/next"
Cohesion: 0.29
Nodes (5): @payloadcms/next@3.96.0, @payloadcms/next, GET, OPTIONS, POST

### Community 59 - "[...slug]/route.ts"
Cohesion: 0.29
Nodes (6): DELETE, GET, OPTIONS, PATCH, POST, PUT

### Community 60 - "Overview.tsx"
Cohesion: 0.47
Nodes (4): Fact(), number, Overview(), formatIndianTime()

## Knowledge Gaps
- **13 isolated node(s):** `Self-reported entries labelled`, `Staff roles: owner, receptionist, content editor`, `Colour journey of sliding sheets`, `Glass and soft shadows`, `Animate only transform, opacity and clip-path` (+8 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 345 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **10 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Task 1: project setup` connect `2026-12-14-phase-1-public-site.md` to `Content Model and Access`, `@playwright/test`, `CLAUDE.md`, `ci.yml`, `devDependencies`, `dotenv`?**
  _High betweenness centrality (0.132) - this node is a cross-community bridge._
- **What connects `Self-reported entries labelled`, `Staff roles: owner, receptionist, content editor`, `Colour journey of sliding sheets` to the rest of the system?**
  _13 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `(site)/layout.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07467532467532467 - nodes in this community are weakly interconnected._
- **Why does `next` connect `heroSlides.ts` to `getPractice`, `(site)/layout.tsx`, `Content Model and Access`, `BodyMap.tsx`, `EnquiryForm.tsx`, `Runtime Dependencies`, `devDependencies`, `video.ts`, `lib/content.ts`, `Media`, `media/page.tsx`, `services/[slug]/page.tsx`, `seo.ts`, `(site)/page.tsx`, `category/[slug]/page.tsx`, `Portfolio.tsx`, `importMap.js`, `seo.int.spec.ts`, `details/page.tsx`, `next.config.ts`?**
  _High betweenness centrality (0.127) - this node is a cross-community bridge._
- **Should `Content Model and Access` be split into smaller, more focused modules?**
  _Cohesion score 0.06007480130902291 - nodes in this community are weakly interconnected._
- **Why does `payload` connect `Content Model and Access` to `(payload)/layout.tsx`, `lib/content.ts`, `lib/password.ts`, `Enquiries.ts`, `README.md`, `EnquiryForm.tsx`, `Runtime Dependencies`, `devDependencies`, `seo.int.spec.ts`, `Overview.tsx`, `admin.spec.ts`?**
  _High betweenness centrality (0.110) - this node is a cross-community bridge._
- **Should `Videos and Generated Types` be split into smaller, more focused modules?**
  _Cohesion score 0.05263157894736842 - nodes in this community are weakly interconnected._