# Graph Report - Physio-website  (2027-01-02)

## Corpus Check
- 247 files · ~130,888 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 6 file(s) not represented in the graph (top: (none) 4, .scss 1, .ico 1)

## Summary
- 1048 nodes · 2556 edges · 65 communities (54 shown, 11 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 64 edges (avg confidence: 0.9)
- Token cost: 182,460 input · 0 output

## Graph Freshness
- Built from commit: `8bd61014`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- browser
- getPractice
- (site)/layout.tsx
- Content Model and Access
- Videos and Generated Types
- contact/page.tsx
- @playwright/test
- steps
- RangeOfMotion.tsx
- CLAUDE.md
- BodyMap.tsx
- EnquiryForm.tsx
- spec.md
- ci.yml
- TypeScript Config
- postgres
- @payloadcms/db-postgres
- Runtime Dependencies
- check
- devDependencies
- env
- NPM Scripts
- dotenv
- Performance and low-end mobile
- on
- Prettier Config
- devDependencies
- Rules for every task
- Architecture, data and security
- vercel.json
- heroSlides.ts
- VideoRail.tsx
- lib/content.ts
- 2026-12-14-phase-1-public-site.md
- placeholder.ts
- Media
- (site)/[slug]/page.tsx
- a11y.spec.ts
- services/[slug]/page.tsx
- growth.int.spec.ts
- README.md
- enquiry.spec.ts
- seo.spec.ts
- next
- seo.ts
- (site)/page.tsx
- overrides
- pages.spec.ts
- category/[slug]/page.tsx
- Portfolio.tsx
- importMap.js
- SEO, accessibility and responsive design
- Task 6: home page
- details/page.tsx
- reviews.spec.ts
- publicPages.ts
- Approach.tsx
- menu.ts
- admin.spec.ts
- accordion.spec.ts
- inner.spec.ts
- vite-tsconfig-paths

## God Nodes (most connected - your core abstractions)
1. `payload` - 53 edges
2. `getPractice` - 46 edges
3. `next` - 46 edges
4. `PageShell()` - 32 edges
5. `pageMetadata()` - 32 edges
6. `HomePage()` - 27 edges
7. `@playwright/test` - 25 edges
8. `react` - 20 edges
9. `Arc()` - 19 edges
10. `Reveal()` - 18 edges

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

## Communities (65 total, 11 thin omitted)

### Community 0 - "browser"
Cohesion: 0.22
Nodes (9): if, needs, runs-on, strategy, timeout-minutes, browser, browser, fail-fast (+1 more)

### Community 1 - "getPractice"
Cohesion: 0.20
Nodes (19): AboutPage(), generateMetadata(), generateMetadata(), generateMetadata(), generateMetadata(), generateMetadata(), generateMetadata(), generateMetadata() (+11 more)

### Community 2 - "(site)/layout.tsx"
Cohesion: 0.06
Nodes (36): Task 4: motion system, Colour journey of sliding sheets, Cursor effects from one listener, Full-screen phone menu, Glass and soft shadows, Inner page shell, Look and feel, Measuring arc signature (+28 more)

### Community 3 - "Content Model and Access"
Cohesion: 0.05
Nodes (63): Task 2: content model and access, sharp@^0.35.6, Glass spine sprite strip: 24 rotated views of teal lumbar vertebrae, Glass spine, payload, sharp, frames, allow() (+55 more)

### Community 4 - "Videos and Generated Types"
Cohesion: 0.05
Nodes (39): Auth, CategoriesSelect, Category, CollectionsWidget, Config, EnquiriesSelect, EnquiryAttempt, EnquiryAttemptsSelect (+31 more)

### Community 5 - "contact/page.tsx"
Cohesion: 0.16
Nodes (19): ContactPage(), ActionBar(), EnquiryForm(), Footer(), Book(), BOOK_HREF, digits(), greeting() (+11 more)

### Community 6 - "@playwright/test"
Cohesion: 0.12
Nodes (3): @playwright/test, widths, routes

### Community 7 - "steps"
Cohesion: 0.31
Nodes (9): steps, steps, id, name, run, uses, with, cache (+1 more)

### Community 8 - "RangeOfMotion.tsx"
Cohesion: 0.12
Nodes (17): angleAt(), foot, forearm, hand, head, Joint, joints, point() (+9 more)

### Community 9 - "CLAUDE.md"
Cohesion: 0.17
Nodes (15): Next.js upgrade reminders, This is NOT the Next.js you know, Feature branches only, Git rules, graphify, Obvious placeholders rule, Owner confirmation before commit or push, Physio website (+7 more)

### Community 10 - "BodyMap.tsx"
Cohesion: 0.20
Nodes (7): body, BodyFigure(), right, areas, BodyMap(), outline(), rememberArea()

### Community 11 - "EnquiryForm.tsx"
Cohesion: 0.07
Nodes (41): enquiryAction(), reviewAction(), track(), sendSafely(), toInput(), ReviewForm(), sendSafely(), BODY_AREAS (+33 more)

### Community 12 - "spec.md"
Cohesion: 0.14
Nodes (17): About page, Build phases and launch checks, Condition service pages, Contact page, Goals, scope and assumptions, Home page, Media page, Patient data access logging (+9 more)

### Community 13 - "ci.yml"
Cohesion: 0.25
Nodes (7): concurrency, cancel-in-progress, group, jobs, name, permissions, contents

### Community 14 - "TypeScript Config"
Cohesion: 0.10
Nodes (20): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+12 more)

### Community 15 - "postgres"
Cohesion: 0.25
Nodes (8): services, POSTGRES_DB, POSTGRES_PASSWORD, env, image, options, ports, postgres

### Community 16 - "@payloadcms/db-postgres"
Cohesion: 0.13
Nodes (3): @payloadcms/db-postgres@3.96.0, @payloadcms/db-postgres, migrations

### Community 17 - "Runtime Dependencies"
Cohesion: 0.12
Nodes (16): dependencies, cross-env@^7.0.3, graphql@^16.8.1, next@16.5.1, payload@3.96.0, @payloadcms/next@3.96.0, @payloadcms/richtext-lexical@3.96.0, @payloadcms/storage-s3@3.96.0 (+8 more)

### Community 18 - "check"
Cohesion: 0.29
Nodes (7): if, outputs, runs-on, services, timeout-minutes, check, site_changed

### Community 19 - "devDependencies"
Cohesion: 0.15
Nodes (12): description, prettier@^3.4.2, @types/node@22.19.9, engines, node, license, name, private (+4 more)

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

### Community 26 - "devDependencies"
Cohesion: 0.11
Nodes (18): eslintConfig, devDependencies, axe-core@4.14.1, eslint@^9.16.0, eslint-config-next@16.5.1, @playwright/test@1.63.0, tsx@4.23.15, @types/react@19.2.14 (+10 more)

### Community 27 - "Rules for every task"
Cohesion: 0.40
Nodes (6): Content shows without JavaScript, Animate only transform, opacity and clip-path, Content readable before JavaScript loads, Illustrative image label, Motion can be turned off, Rules for every task

### Community 28 - "Architecture, data and security"
Cohesion: 0.14
Nodes (17): Architecture, data and security, Deny by default access, DPDP compliance, Email one-time code login, Encrypted backups and monthly restore test, Fully custom React and Node, Guardian consent for under-18 accounts, Login lockout and rate limits (+9 more)

### Community 30 - "vercel.json"
Cohesion: 0.25
Nodes (7): buildCommand, main, framework, git, deploymentEnabled, regions, $schema

### Community 31 - "heroSlides.ts"
Cohesion: 0.15
Nodes (17): Resistance band photo: older woman doing a seated leg exercise, Hero photo: woman in overhead stretch on dark teal background, Hero cutout: woman in overhead stretch, transparent background, Hero variants: layered, photo banner or slider, HeroSliderFixture(), Hero(), HeroSlider(), HeroSlideView() (+9 more)

### Community 32 - "VideoRail.tsx"
Cohesion: 0.27
Nodes (7): FollowUs(), Profile, Profiles(), thumb(), toRailPosts(), RailVideo, SocialPost

### Community 33 - "lib/content.ts"
Cohesion: 0.14
Nodes (18): vitest, ReviewsPage(), ServicePage(), anon, cached(), client(), getFaqs, getMenu (+10 more)

### Community 34 - "2026-12-14-phase-1-public-site.md"
Cohesion: 0.33
Nodes (9): Mumbai-region deployment, Phase 1 build plan: public site, Review focus, Task 10: release gates and deployment, Task 1: project setup, Task 3: theme, layout and mobile bar, Task 8: enquiry form, Task 9: SEO (+1 more)

### Community 35 - "placeholder.ts"
Cohesion: 0.20
Nodes (6): before, dir, dirExisted, indexFile, root, run

### Community 36 - "Media"
Cohesion: 0.23
Nodes (7): Button and region accordion instead of details, Task 5: smooth accordion, @payloadcms/richtext-lexical, AccordionFixture(), Accordion(), AccordionItem, Props

### Community 37 - "(site)/[slug]/page.tsx"
Cohesion: 0.25
Nodes (11): generateMetadata(), OwnPage(), Part(), Props, SocialPage(), toRailVideos(), VideoRail(), Media() (+3 more)

### Community 38 - "a11y.spec.ts"
Cohesion: 0.29
Nodes (3): axeSource, Finding, routes

### Community 39 - "services/[slug]/page.tsx"
Cohesion: 0.13
Nodes (14): Blog articles, PostPage(), Props, Props, Props, Item, MoreLinks(), previewUrl() (+6 more)

### Community 40 - "growth.int.spec.ts"
Cohesion: 0.14
Nodes (17): POST(), Enquiries, Fact(), number, Overview(), ago(), dashboardFacts(), enquiryFacts() (+9 more)

### Community 41 - "README.md"
Cohesion: 0.09
Nodes (31): No real patient data rule, Local development setup, Neon dev branch before use, Neon (hosted, planned), Neon project, PostgreSQL (local), Rules, Honeypot, duplicate and rate-limit checks (+23 more)

### Community 42 - "enquiry.spec.ts"
Cohesion: 0.47
Nodes (4): addr(), fill(), mobile(), octet()

### Community 45 - "next"
Cohesion: 0.21
Nodes (10): Legal pages, Task 7: other public pages, next, metadata, NotFound(), PrivacyPage(), TermsPage(), PageShell() (+2 more)

### Community 46 - "seo.ts"
Cohesion: 0.13
Nodes (21): robots(), generateMetadata(), MediaPage(), Props, JsonLd(), getVideos, absolute(), articleData() (+13 more)

### Community 47 - "(site)/page.tsx"
Cohesion: 0.42
Nodes (9): generateMetadata(), HomePage(), Faq(), Move(), Portfolio(), Services(), Watch(), Reveal() (+1 more)

### Community 49 - "overrides"
Cohesion: 0.50
Nodes (4): esbuild, overrides, @esbuild-kit/core-utils, happy-dom

### Community 51 - "category/[slug]/page.tsx"
Cohesion: 0.24
Nodes (13): CategoryPage(), find(), generateMetadata(), Props, BlogPage(), PostList(), getCategories(), getPosts (+5 more)

### Community 52 - "Portfolio.tsx"
Cohesion: 0.39
Nodes (4): Doctor portfolio, CountUp(), useMotion(), Props

### Community 53 - "importMap.js"
Cohesion: 0.06
Nodes (25): contentPolicy, dirname, __filename, nextConfig, securityHeaders, @payloadcms/next, importMap, Args (+17 more)

### Community 54 - "SEO, accessibility and responsive design"
Cohesion: 0.25
Nodes (8): Mobile first rule, Design for 360 px first, Fixed bottom bar on phones, Named author, review date and sources on articles, SEO, accessibility and responsive design, Structured data, WCAG 2.2 level AA, Lighthouse CI budgets and axe checks

### Community 55 - "Task 6: home page"
Cohesion: 0.32
Nodes (3): Task 6: home page, Marquee(), Statement()

### Community 56 - "details/page.tsx"
Cohesion: 0.29
Nodes (7): DetailsFixture(), post(), review(), Fees(), Reviews(), formatRupees(), Review

### Community 57 - "reviews.spec.ts"
Cohesion: 0.33
Nodes (4): address(), byTag, octet(), tag

### Community 58 - "publicPages.ts"
Cohesion: 0.48
Nodes (5): sitemap(), getSitemapDocs(), pagePath(), Page, publicPages()

### Community 60 - "menu.ts"
Cohesion: 0.33
Nodes (5): slugProblem(), TAKEN, USUAL, Menu, Page

## Knowledge Gaps
- **13 isolated node(s):** `Self-reported entries labelled`, `Staff roles: owner, receptionist, content editor`, `Animate only transform, opacity and clip-path`, `DPDP compliance`, `Guardian consent for under-18 accounts` (+8 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 360 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **11 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Task 1: project setup` connect `2026-12-14-phase-1-public-site.md` to `vite-tsconfig-paths`, `Content Model and Access`, `@playwright/test`, `CLAUDE.md`, `ci.yml`, `devDependencies`, `dotenv`?**
  _High betweenness centrality (0.130) - this node is a cross-community bridge._
- **What connects `Self-reported entries labelled`, `Staff roles: owner, receptionist, content editor`, `Animate only transform, opacity and clip-path` to the rest of the system?**
  _13 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `(site)/layout.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.059027777777777776 - nodes in this community are weakly interconnected._
- **Why does `next` connect `next` to `getPractice`, `(site)/layout.tsx`, `Content Model and Access`, `contact/page.tsx`, `BodyMap.tsx`, `EnquiryForm.tsx`, `Runtime Dependencies`, `devDependencies`, `heroSlides.ts`, `VideoRail.tsx`, `lib/content.ts`, `Media`, `(site)/[slug]/page.tsx`, `services/[slug]/page.tsx`, `seo.ts`, `category/[slug]/page.tsx`, `Portfolio.tsx`, `importMap.js`, `details/page.tsx`, `publicPages.ts`, `Approach.tsx`?**
  _High betweenness centrality (0.127) - this node is a cross-community bridge._
- **Should `Content Model and Access` be split into smaller, more focused modules?**
  _Cohesion score 0.054343434343434346 - nodes in this community are weakly interconnected._
- **Why does `payload` connect `Content Model and Access` to `lib/content.ts`, `(site)/layout.tsx`, `contact/page.tsx`, `growth.int.spec.ts`, `README.md`, `EnquiryForm.tsx`, `seo.ts`, `Runtime Dependencies`, `devDependencies`, `importMap.js`, `reviews.spec.ts`, `admin.spec.ts`?**
  _High betweenness centrality (0.127) - this node is a cross-community bridge._
- **Should `Videos and Generated Types` be split into smaller, more focused modules?**
  _Cohesion score 0.05 - nodes in this community are weakly interconnected._