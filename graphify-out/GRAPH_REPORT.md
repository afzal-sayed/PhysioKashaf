# Graph Report - Physio-website  (2026-12-23)

## Corpus Check
- 154 files · ~38,825 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 6 file(s) not represented in the graph (top: (none) 4, .scss 1, .env 1)

## Summary
- 612 nodes · 1155 edges · 28 communities (24 shown, 4 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 16 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `aa3844db`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Phase 1 build plan: public site
- contact/page.tsx
- Physio website
- @payloadcms/next
- payload.config.ts
- payload-types.ts
- check
- payload
- compilerOptions
- dependencies
- devDependencies
- (site)/page.tsx
- next
- scripts
- dotenv
- @playwright/test
- .mcp.json
- (site)/layout.tsx
- vite-tsconfig-paths
- .prettierrc.json
- eslint-config-next
- AGENTS.md
- access.int.spec.ts
- lib/enquiry.ts
- package.json
- RangeOfMotion.tsx
- heroSlides.ts

## God Nodes (most connected - your core abstractions)
1. `next` - 29 edges
2. `payload` - 28 edges
3. `getPractice` - 25 edges
4. `HomePage()` - 19 edges
5. `PageShell()` - 18 edges
6. `compilerOptions` - 17 edges
7. `Reveal()` - 16 edges
8. `react` - 16 edges
9. `pageTitle()` - 15 edges
10. `Arc()` - 15 edges

## Surprising Connections (you probably didn't know these)
- `Task 2: content model and access` --references--> `Practice`  [INFERRED]
  docs/superpowers/plans/2026-12-14-phase-1-public-site.md → src/payload-types.ts
- `globalSetup()` --calls--> `seedPlaceholders()`  [EXTRACTED]
  tests/e2e/global-setup.ts → src/seed/placeholder.ts
- `generateMetadata()` --calls--> `getPractice`  [EXTRACTED]
  src/app/(site)/layout.tsx → src/lib/content.ts
- `AboutPage()` --calls--> `getPortfolio`  [EXTRACTED]
  src/app/(site)/about/page.tsx → src/lib/content.ts
- `BlogPage()` --calls--> `Arc()`  [EXTRACTED]
  src/app/(site)/blog/page.tsx → src/components/Arc.tsx

## Import Cycles
- None detected.

## Communities (28 total, 4 thin omitted)

### Community 0 - "Phase 1 build plan: public site"
Cohesion: 0.05
Nodes (39): Local development setup, Neon (hosted, planned), Neon project, PostgreSQL (local), Rules, Architecture, data and security, Build phases and launch checks, Goals, scope and assumptions (+31 more)

### Community 1 - "contact/page.tsx"
Cohesion: 0.19
Nodes (12): ContactPage(), generateMetadata(), RootLayout(), ActionBar(), EnquiryForm(), Footer(), Book(), digits() (+4 more)

### Community 2 - "Physio website"
Cohesion: 0.22
Nodes (8): Git rules, graphify, Physio website, Project skills (`.claude/skills/`), Read first, Rules, Stack, Task 1 trap

### Community 4 - "@payloadcms/next"
Cohesion: 0.08
Nodes (15): @payloadcms/next@3.96.0, @payloadcms/next, importMap, Args, Args, GET, OPTIONS, POST (+7 more)

### Community 5 - "payload.config.ts"
Cohesion: 0.09
Nodes (30): dirname, __filename, nextConfig, payload, isStaff(), publishedOrStaff(), Enquiries, EnquiryAttempts (+22 more)

### Community 6 - "payload-types.ts"
Cohesion: 0.06
Nodes (36): toRailVideos(), RailVideo, VideoRail(), Watch(), toEmbedUrl(), Auth, CollectionsWidget, Config (+28 more)

### Community 7 - "check"
Cohesion: 0.08
Nodes (25): env, runs-on, services, steps, CI, DATABASE_URL, PAYLOAD_SECRET, POSTGRES_DB (+17 more)

### Community 8 - "payload"
Cohesion: 0.10
Nodes (20): driver, command, image, logging, ports, volumes, command, depends_on (+12 more)

### Community 9 - "compilerOptions"
Cohesion: 0.10
Nodes (20): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+12 more)

### Community 10 - "dependencies"
Cohesion: 0.15
Nodes (13): dependencies, cross-env@^7.0.3, graphql@^16.8.1, next@16.5.1, payload@3.96.0, @payloadcms/db-postgres@3.96.0, @payloadcms/ui@3.96.0, react-dom@19.2.9 (+5 more)

### Community 11 - "devDependencies"
Cohesion: 0.13
Nodes (15): devDependencies, eslint@^9.16.0, jsdom@28.0.0, prettier@^3.4.2, @testing-library/react@16.3.0, @types/node@22.19.9, @types/react@19.2.14, typescript@5.7.3 (+7 more)

### Community 12 - "(site)/page.tsx"
Cohesion: 0.09
Nodes (24): AccordionFixture(), HomePage(), Accordion(), AccordionItem, Props, Approach(), Faq(), Marquee() (+16 more)

### Community 13 - "next"
Cohesion: 0.09
Nodes (35): @payloadcms/richtext-lexical@3.96.0, next, @payloadcms/richtext-lexical, AboutPage(), generateMetadata(), BlogPage(), generateMetadata(), generateMetadata() (+27 more)

### Community 14 - "scripts"
Cohesion: 0.15
Nodes (13): scripts, build, dev, devsafe, generate:importmap, generate:types, lint, payload (+5 more)

### Community 16 - "@playwright/test"
Cohesion: 0.07
Nodes (14): @playwright/test@1.63.0, @playwright/test, height(), panel(), addr(), fill(), mobile(), octet() (+6 more)

### Community 18 - "(site)/layout.tsx"
Cohesion: 0.09
Nodes (23): react@19.2.9, react, generateMetadata(), manrope, viewport, Arc(), Props, Header() (+15 more)

### Community 20 - "vite-tsconfig-paths"
Cohesion: 0.40
Nodes (4): vite-tsconfig-paths@6.0.5, @vitejs/plugin-react@4.5.2, vite-tsconfig-paths, @vitejs/plugin-react

### Community 21 - ".prettierrc.json"
Cohesion: 0.40
Nodes (4): printWidth, semi, singleQuote, trailingComma

### Community 22 - "eslint-config-next"
Cohesion: 0.50
Nodes (3): eslintConfig, eslint-config-next@16.5.1, eslint-config-next

### Community 24 - "access.int.spec.ts"
Cohesion: 0.20
Nodes (7): sharp@^0.35.6, vitest@4.0.18, sharp, vitest, frames, anon, uid

### Community 25 - "lib/enquiry.ts"
Cohesion: 0.14
Nodes (14): clientAddress(), enquiryAction(), submitEnquiry(), sendSafely(), EnquiryResult, keyFor(), MAX_ATTEMPTS_PER_HOUR, processEnquiry() (+6 more)

### Community 26 - "package.json"
Cohesion: 0.17
Nodes (11): description, tsx@4.23.15, @types/react-dom@19.2.3, engines, node, license, name, type (+3 more)

### Community 27 - "RangeOfMotion.tsx"
Cohesion: 0.08
Nodes (23): body, BodyFigure(), right, areas, BodyMap(), outline(), angleAt(), foot (+15 more)

### Community 29 - "heroSlides.ts"
Cohesion: 0.16
Nodes (15): HeroSliderFixture(), Hero(), HeroSlider(), HeroSlideView(), LayeredHero(), splitWord(), DEFAULT_CTA, getHeroSlides() (+7 more)

## Knowledge Gaps
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `contact/page.tsx`, `@payloadcms/next`, `payload.config.ts`, `payload-types.ts`, `dependencies`, `(site)/page.tsx`, `(site)/layout.tsx`, `lib/enquiry.ts`, `package.json`, `heroSlides.ts`?**
  _High betweenness centrality (0.178) - this node is a cross-community bridge._
- **Should `Phase 1 build plan: public site` be split into smaller, more focused modules?**
  _Cohesion score 0.046511627906976744 - nodes in this community are weakly interconnected._
- **Why does `Practice` connect `contact/page.tsx` to `Phase 1 build plan: public site`, `next`, `payload-types.ts`?**
  _High betweenness centrality (0.116) - this node is a cross-community bridge._
- **Should `@payloadcms/next` be split into smaller, more focused modules?**
  _Cohesion score 0.08045977011494253 - nodes in this community are weakly interconnected._
- **Why does `Task 2: content model and access` connect `Phase 1 build plan: public site` to `contact/page.tsx`?**
  _High betweenness centrality (0.113) - this node is a cross-community bridge._
- **Should `payload.config.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09427609427609428 - nodes in this community are weakly interconnected._
- **Should `payload-types.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.059800664451827246 - nodes in this community are weakly interconnected._