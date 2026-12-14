# Graph Report - Physio-website  (2026-12-14)

## Corpus Check
- 116 files · ~20,700 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 6 file(s) not represented in the graph (top: (none) 4, .scss 1, .env 1)

## Summary
- 489 nodes · 871 edges · 26 communities (22 shown, 4 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 14 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `624f07c4`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Phase 1 build plan: public site
- Physiotherapy website: structure and build spec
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
- Payload Blank Template
- @playwright/test
- .mcp.json
- (site)/layout.tsx
- Local development setup
- vite-tsconfig-paths
- .prettierrc.json
- eslint-config-next
- AGENTS.md
- access.int.spec.ts
- accordion.spec.ts

## God Nodes (most connected - your core abstractions)
1. `getPractice` - 24 edges
2. `next` - 24 edges
3. `payload` - 23 edges
4. `PageShell()` - 17 edges
5. `compilerOptions` - 17 edges
6. `Reveal()` - 16 edges
7. `pageTitle()` - 15 edges
8. `HomePage()` - 15 edges
9. `Phase 1 build plan: public site` - 13 edges
10. `scripts` - 13 edges

## Surprising Connections (you probably didn't know these)
- `Task 2: content model and access` --references--> `Practice`  [INFERRED]
  docs/superpowers/plans/2026-12-14-phase-1-public-site.md → src/payload-types.ts
- `globalSetup()` --calls--> `seedPlaceholders()`  [EXTRACTED]
  tests/e2e/global-setup.ts → src/seed/placeholder.ts
- `BlogPage()` --calls--> `getPosts`  [EXTRACTED]
  src/app/(site)/blog/page.tsx → src/lib/content.ts
- `ContactPage()` --calls--> `telHref()`  [EXTRACTED]
  src/app/(site)/contact/page.tsx → src/lib/contact.ts
- `ContactPage()` --calls--> `whatsappHref()`  [EXTRACTED]
  src/app/(site)/contact/page.tsx → src/lib/contact.ts

## Import Cycles
- None detected.

## Communities (26 total, 4 thin omitted)

### Community 0 - "Phase 1 build plan: public site"
Cohesion: 0.13
Nodes (14): Phase 1 build plan: public site, Review focus, Rules for every task, Task 10: release gates and deployment, Task 1: project setup, Task 2: content model and access, Task 3: theme, layout and mobile bar, Task 4: motion system (+6 more)

### Community 1 - "Physiotherapy website: structure and build spec"
Cohesion: 0.22
Nodes (8): Architecture, data and security, Build phases and launch checks, Goals, scope and assumptions, Patient portal and admin panel, Performance and low-end mobile, Physiotherapy website: structure and build spec, SEO, accessibility and responsive design, Site map and pages

### Community 2 - "Physio website"
Cohesion: 0.22
Nodes (8): Git rules, graphify, Physio website, Project skills (`.claude/skills/`), Read first, Rules, Stack, Task 1 trap

### Community 4 - "@payloadcms/next"
Cohesion: 0.08
Nodes (15): @payloadcms/next@3.96.0, @payloadcms/next, importMap, Args, Args, GET, OPTIONS, POST (+7 more)

### Community 5 - "payload.config.ts"
Cohesion: 0.10
Nodes (28): dirname, __filename, nextConfig, payload, isStaff(), publishedOrStaff(), Enquiries, Faqs (+20 more)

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
Cohesion: 0.12
Nodes (16): dependencies, cross-env@^7.0.3, graphql@^16.8.1, gsap@3.15.1, next@16.5.1, payload@3.96.0, @payloadcms/db-postgres@3.96.0, @payloadcms/richtext-lexical@3.96.0 (+8 more)

### Community 11 - "devDependencies"
Cohesion: 0.10
Nodes (26): description, devDependencies, eslint@^9.16.0, jsdom@28.0.0, prettier@^3.4.2, @testing-library/react@16.3.0, tsx@4.23.15, @types/node@22.19.9 (+18 more)

### Community 12 - "(site)/page.tsx"
Cohesion: 0.08
Nodes (32): AccordionFixture(), HomePage(), Accordion(), AccordionItem, Props, ActionBar(), Approach(), areas (+24 more)

### Community 13 - "next"
Cohesion: 0.12
Nodes (30): next, @payloadcms/richtext-lexical, AboutPage(), generateMetadata(), BlogPage(), generateMetadata(), generateMetadata(), PostPage() (+22 more)

### Community 14 - "scripts"
Cohesion: 0.15
Nodes (13): scripts, build, dev, devsafe, generate:importmap, generate:types, lint, payload (+5 more)

### Community 15 - "Payload Blank Template"
Cohesion: 0.18
Nodes (10): Clone, Collections, Development, Docker, Docker (Optional), How it works, Payload Blank Template, Questions (+2 more)

### Community 16 - "@playwright/test"
Cohesion: 0.11
Nodes (8): dotenv@16.4.7, @playwright/test@1.63.0, dotenv, @playwright/test, widths, contentRoutes, staticRoutes, LoginOptions

### Community 18 - "(site)/layout.tsx"
Cohesion: 0.10
Nodes (20): react@19.2.9, react, manrope, metadata, RootLayout(), viewport, Footer(), Header() (+12 more)

### Community 19 - "Local development setup"
Cohesion: 0.33
Nodes (5): Local development setup, Neon (hosted, planned), Neon project, PostgreSQL (local), Rules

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
Cohesion: 0.25
Nodes (6): sharp@^0.35.6, vitest@4.0.18, sharp, vitest, anon, uid

## Knowledge Gaps
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `@payloadcms/next`, `payload.config.ts`, `payload-types.ts`, `dependencies`, `devDependencies`, `(site)/page.tsx`, `(site)/layout.tsx`?**
  _High betweenness centrality (0.171) - this node is a cross-community bridge._
- **Should `Phase 1 build plan: public site` be split into smaller, more focused modules?**
  _Cohesion score 0.13333333333333333 - nodes in this community are weakly interconnected._
- **Why does `@payloadcms/richtext-lexical` connect `next` to `@payloadcms/next`, `payload.config.ts`, `dependencies`, `devDependencies`, `(site)/page.tsx`?**
  _High betweenness centrality (0.066) - this node is a cross-community bridge._
- **Should `@payloadcms/next` be split into smaller, more focused modules?**
  _Cohesion score 0.08045977011494253 - nodes in this community are weakly interconnected._
- **Why does `payload` connect `payload.config.ts` to `@payloadcms/next`, `dependencies`, `devDependencies`, `(site)/page.tsx`, `access.int.spec.ts`?**
  _High betweenness centrality (0.065) - this node is a cross-community bridge._
- **Should `payload.config.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.0988235294117647 - nodes in this community are weakly interconnected._
- **Should `payload-types.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.05603864734299517 - nodes in this community are weakly interconnected._