# Graph Report - Physio-website  (2027-01-02)

## Corpus Check
- 220 files · ~92,428 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 6 file(s) not represented in the graph (top: (none) 4, .scss 1, .ico 1)

## Summary
- 948 nodes · 2201 edges · 64 communities (53 shown, 11 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 64 edges (avg confidence: 0.9)
- Token cost: 182,460 input · 0 output

## Graph Freshness
- Built from commit: `9e952e32`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- browser
- getPractice
- Layout, Header and Motion
- Content Model and Access
- Videos and Generated Types
- @payloadcms/next
- @playwright/test
- steps
- RangeOfMotion.tsx
- CLAUDE.md
- local-dev.md
- Enquiry Form Code
- PageShell
- ci.yml
- TypeScript Config
- postgres
- spec.md
- Runtime Dependencies
- check
- devDependencies
- env
- NPM Scripts
- engines
- seo.ts
- on
- Prettier Config
- ESLint Config
- blog/[slug]/page.tsx
- Architecture, data and security
- vercel.json
- heroSlides.ts
- services/[slug]/page.tsx
- (site)/page.tsx
- 2026-12-14-phase-1-public-site.md
- placeholder.ts
- lib/content.ts
- media/page.tsx
- a11y.spec.ts
- Services.tsx
- @payloadcms/db-postgres
- README.md
- enquiry.spec.ts
- seo.spec.ts
- render-spine.mjs
- publicPages.ts
- growth.int.spec.ts
- overrides
- pages.spec.ts
- Portfolio.tsx
- [[...segments]]/not-found.tsx
- lib/password.ts
- next.config.ts
- importMap.js
- format.ts
- Statement.tsx
- [...slug]/route.ts
- dashboard.ts
- vitest
- admin.spec.ts
- accordion.spec.ts
- inner.spec.ts

## God Nodes (most connected - your core abstractions)
1. `payload` - 44 edges
2. `next` - 42 edges
3. `getPractice` - 38 edges
4. `pageMetadata()` - 26 edges
5. `PageShell()` - 26 edges
6. `HomePage()` - 24 edges
7. `@playwright/test` - 22 edges
8. `react` - 19 edges
9. `Reveal()` - 18 edges
10. `Arc()` - 17 edges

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

## Communities (64 total, 11 thin omitted)

### Community 0 - "browser"
Cohesion: 0.22
Nodes (9): if, needs, runs-on, strategy, timeout-minutes, browser, browser, fail-fast (+1 more)

### Community 1 - "getPractice"
Cohesion: 0.16
Nodes (23): Legal pages, AboutPage(), generateMetadata(), generateMetadata(), generateMetadata(), generateMetadata(), generateMetadata(), generateMetadata() (+15 more)

### Community 2 - "Layout, Header and Motion"
Cohesion: 0.05
Nodes (47): Task 4: motion system, Measuring arc signature, react, ContactPage(), generateMetadata(), manrope, revalidate, RootLayout() (+39 more)

### Community 3 - "Content Model and Access"
Cohesion: 0.07
Nodes (51): Task 2: content model and access, sharp@^0.35.6, payload, sharp, allow(), hiddenExcept(), is(), ownerField() (+43 more)

### Community 4 - "Videos and Generated Types"
Cohesion: 0.05
Nodes (41): DetailsFixture(), review(), Notice(), Reviews(), indianDay, NoticeContent, noticeShows(), Auth (+33 more)

### Community 5 - "@payloadcms/next"
Cohesion: 0.17
Nodes (6): @payloadcms/next@3.96.0, @payloadcms/next, GET, OPTIONS, POST, Args

### Community 7 - "steps"
Cohesion: 0.31
Nodes (9): steps, steps, id, name, run, uses, with, cache (+1 more)

### Community 8 - "RangeOfMotion.tsx"
Cohesion: 0.10
Nodes (19): Move(), outline(), angleAt(), foot, forearm, hand, head, Joint (+11 more)

### Community 9 - "CLAUDE.md"
Cohesion: 0.17
Nodes (15): Next.js upgrade reminders, This is NOT the Next.js you know, Feature branches only, Git rules, graphify, Obvious placeholders rule, Owner confirmation before commit or push, Physio website (+7 more)

### Community 10 - "local-dev.md"
Cohesion: 0.31
Nodes (8): No real patient data rule, Local development setup, Neon dev branch before use, Neon (hosted, planned), Neon project, PostgreSQL (local), Rules, Neon

### Community 11 - "Enquiry Form Code"
Cohesion: 0.08
Nodes (38): Honeypot, duplicate and rate-limit checks, Task 8: enquiry form, Enquiry form, Enquiry spam and rate limits, Minimal enquiry data, Trusted x-forwarded-for requirement, clientAddress(), enquiryAction() (+30 more)

### Community 12 - "PageShell"
Cohesion: 0.23
Nodes (14): Task 7: other public pages, CategoryPage(), find(), Props, BlogPage(), metadata, NotFound(), Media() (+6 more)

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
Cohesion: 0.10
Nodes (26): Mobile first rule, Performance budgets, About page, Blog articles, Condition service pages, Contact page, Design for 360 px first, Goals, scope and assumptions (+18 more)

### Community 17 - "Runtime Dependencies"
Cohesion: 0.14
Nodes (14): dependencies, cross-env@^7.0.3, graphql@^16.8.1, next@16.5.1, payload@3.96.0, @payloadcms/storage-s3@3.96.0, @payloadcms/ui@3.96.0, react@19.2.9 (+6 more)

### Community 18 - "check"
Cohesion: 0.29
Nodes (7): if, outputs, runs-on, services, timeout-minutes, check, site_changed

### Community 19 - "devDependencies"
Cohesion: 0.11
Nodes (24): description, devDependencies, axe-core@4.14.1, eslint@^9.16.0, @playwright/test@1.63.0, prettier@^3.4.2, tsx@4.23.15, @types/node@22.19.9 (+16 more)

### Community 20 - "env"
Cohesion: 0.33
Nodes (6): env, DATABASE_URL, PAYLOAD_SECRET, TEST_DATABASE_URL, TOKEN, env

### Community 21 - "NPM Scripts"
Cohesion: 0.14
Nodes (14): scripts, build, build:deploy, check:migrations, dev, generate:importmap, generate:types, lint (+6 more)

### Community 23 - "seo.ts"
Cohesion: 0.20
Nodes (15): robots(), absolute(), articleData(), breadcrumbData(), clinicData(), context, PageInfo, real() (+7 more)

### Community 24 - "on"
Cohesion: 0.40
Nodes (5): on, pull_request, push, types, branches

### Community 25 - "Prettier Config"
Cohesion: 0.40
Nodes (4): printWidth, semi, singleQuote, trailingComma

### Community 26 - "ESLint Config"
Cohesion: 0.50
Nodes (3): eslintConfig, eslint-config-next@16.5.1, eslint-config-next

### Community 27 - "blog/[slug]/page.tsx"
Cohesion: 0.29
Nodes (6): PostPage(), Props, JsonLd(), getPost, Crumb, jsonLd()

### Community 28 - "Architecture, data and security"
Cohesion: 0.10
Nodes (25): Architecture, data and security, Build phases and launch checks, Deny by default access, DPDP compliance, Email one-time code login, Encrypted backups and monthly restore test, Fully custom React and Node, Guardian consent for under-18 accounts (+17 more)

### Community 30 - "vercel.json"
Cohesion: 0.25
Nodes (7): buildCommand, main, framework, git, deploymentEnabled, regions, $schema

### Community 31 - "heroSlides.ts"
Cohesion: 0.10
Nodes (23): Resistance band photo: older woman doing a seated leg exercise, Hands-on shoulder assessment photo: therapist supporting a raised arm, Hero photo: woman in overhead stretch on dark teal background, Hero cutout: woman in overhead stretch, transparent background, Hero variants: layered, photo banner or slider, HeroSliderFixture(), Hero(), HeroSlider() (+15 more)

### Community 32 - "services/[slug]/page.tsx"
Cohesion: 0.17
Nodes (8): next, Props, ServicePage(), Props, Item, MoreLinks(), previewUrl(), Media

### Community 33 - "(site)/page.tsx"
Cohesion: 0.28
Nodes (7): Approach(), Faq(), Watch(), Illustration(), Props, Reveal(), Faq

### Community 34 - "2026-12-14-phase-1-public-site.md"
Cohesion: 0.22
Nodes (13): Content shows without JavaScript, Fixed bottom bar on phones, Animate only transform, opacity and clip-path, Content readable before JavaScript loads, Illustrative image label, Motion can be turned off, Phase 1 build plan: public site, Review focus (+5 more)

### Community 35 - "placeholder.ts"
Cohesion: 0.11
Nodes (8): dotenv@16.4.7, dotenv, before, dir, dirExisted, indexFile, root, run

### Community 36 - "lib/content.ts"
Cohesion: 0.27
Nodes (14): HomePage(), anon, cached(), client(), getFaqs, getHome, getPortfolio, getReviews (+6 more)

### Community 37 - "media/page.tsx"
Cohesion: 0.23
Nodes (8): Video player loads only on tap, MediaPage(), Props, toRailVideos(), RailVideo, VideoRail(), toEmbedUrl(), Video

### Community 38 - "a11y.spec.ts"
Cohesion: 0.29
Nodes (3): axeSource, Finding, routes

### Community 39 - "Services.tsx"
Cohesion: 0.22
Nodes (8): Button and region accordion instead of details, Task 5: smooth accordion, AccordionFixture(), Accordion(), AccordionItem, Props, Services(), Service

### Community 40 - "@payloadcms/db-postgres"
Cohesion: 0.18
Nodes (3): @payloadcms/db-postgres@3.96.0, @payloadcms/db-postgres, migrations

### Community 41 - "README.md"
Cohesion: 0.17
Nodes (18): Colour journey of sliding sheets, Commands, Cursor effects from one listener, Database hosting, Editing the home page in the admin, Full-screen phone menu, Glass and soft shadows, Inner page shell (+10 more)

### Community 42 - "enquiry.spec.ts"
Cohesion: 0.47
Nodes (4): addr(), fill(), mobile(), octet()

### Community 45 - "render-spine.mjs"
Cohesion: 0.50
Nodes (3): Glass spine sprite strip: 24 rotated views of teal lumbar vertebrae, Glass spine, frames

### Community 46 - "publicPages.ts"
Cohesion: 0.29
Nodes (8): POST(), sitemap(), getSitemapDocs(), dayInIndia(), Page, publicPages(), countVisit(), Database

### Community 47 - "growth.int.spec.ts"
Cohesion: 0.29
Nodes (7): idOf(), postsAbout(), relatedPosts(), same(), Enquiry, Post, anon

### Community 49 - "overrides"
Cohesion: 0.50
Nodes (4): esbuild, overrides, @esbuild-kit/core-utils, happy-dom

### Community 51 - "Portfolio.tsx"
Cohesion: 0.31
Nodes (6): @payloadcms/richtext-lexical@3.96.0, Doctor portfolio, @payloadcms/richtext-lexical, Portfolio(), CountUp(), Portfolio

### Community 52 - "[[...segments]]/not-found.tsx"
Cohesion: 0.22
Nodes (3): importMap, Args, Args

### Community 53 - "lib/password.ts"
Cohesion: 0.39
Nodes (6): PasswordRules(), requireStrongPassword(), COMMON, passwordProblems(), PasswordRule, passwordRules

### Community 54 - "next.config.ts"
Cohesion: 0.25
Nodes (5): contentPolicy, dirname, __filename, nextConfig, securityHeaders

### Community 55 - "importMap.js"
Cohesion: 0.36
Nodes (4): Fact(), number, Overview(), formatIndianTime()

### Community 56 - "format.ts"
Cohesion: 0.32
Nodes (5): Fees(), date, formatRupees(), indianTime, rupees

### Community 58 - "[...slug]/route.ts"
Cohesion: 0.29
Nodes (6): DELETE, GET, OPTIONS, PATCH, POST, PUT

### Community 59 - "dashboard.ts"
Cohesion: 0.48
Nodes (4): ago(), dashboardFacts(), enquiryFacts(), visitFacts()

### Community 60 - "vitest"
Cohesion: 0.40
Nodes (4): vite-tsconfig-paths@6.0.5, vitest@4.1.12, vite-tsconfig-paths, vitest

## Knowledge Gaps
- **13 isolated node(s):** `Neon dev branch before use`, `Self-reported entries labelled`, `Staff roles: owner, receptionist, content editor`, `Colour journey of sliding sheets`, `Glass and soft shadows` (+8 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 331 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **11 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Task 1: project setup` connect `2026-12-14-phase-1-public-site.md` to `Content Model and Access`, `placeholder.ts`, `@playwright/test`, `CLAUDE.md`, `ci.yml`, `devDependencies`, `vitest`?**
  _High betweenness centrality (0.138) - this node is a cross-community bridge._
- **What connects `Neon dev branch before use`, `Self-reported entries labelled`, `Staff roles: owner, receptionist, content editor` to the rest of the system?**
  _13 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Layout, Header and Motion` be split into smaller, more focused modules?**
  _Cohesion score 0.05126050420168067 - nodes in this community are weakly interconnected._
- **Why does `next` connect `services/[slug]/page.tsx` to `getPractice`, `Layout, Header and Motion`, `Content Model and Access`, `Videos and Generated Types`, `Enquiry Form Code`, `PageShell`, `Runtime Dependencies`, `devDependencies`, `seo.ts`, `blog/[slug]/page.tsx`, `heroSlides.ts`, `(site)/page.tsx`, `lib/content.ts`, `media/page.tsx`, `Services.tsx`, `publicPages.ts`, `Portfolio.tsx`, `[[...segments]]/not-found.tsx`, `next.config.ts`?**
  _High betweenness centrality (0.137) - this node is a cross-community bridge._
- **Should `Content Model and Access` be split into smaller, more focused modules?**
  _Cohesion score 0.06955736224028906 - nodes in this community are weakly interconnected._
- **Why does `payload` connect `Content Model and Access` to `lib/content.ts`, `@payloadcms/next`, `Videos and Generated Types`, `Enquiry Form Code`, `publicPages.ts`, `growth.int.spec.ts`, `Runtime Dependencies`, `devDependencies`, `seo.ts`, `lib/password.ts`, `importMap.js`, `dashboard.ts`, `admin.spec.ts`, `heroSlides.ts`?**
  _High betweenness centrality (0.109) - this node is a cross-community bridge._
- **Should `Videos and Generated Types` be split into smaller, more focused modules?**
  _Cohesion score 0.05061224489795919 - nodes in this community are weakly interconnected._