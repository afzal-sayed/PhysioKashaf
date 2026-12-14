# Graph Report - Physio-website  (2026-12-14)

## Corpus Check
- 101 files · ~17,699 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 6 file(s) not represented in the graph (top: (none) 4, .scss 1, .env 1)

## Summary
- 445 nodes · 723 edges · 28 communities (25 shown, 3 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 14 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `663f875c`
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
- package.json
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
- placeholder.ts
- ActionBar.tsx
- Watch.tsx

## God Nodes (most connected - your core abstractions)
1. `payload` - 23 edges
2. `compilerOptions` - 17 edges
3. `next` - 16 edges
4. `Reveal()` - 16 edges
5. `HomePage()` - 15 edges
6. `scripts` - 13 edges
7. `Phase 1 build plan: public site` - 13 edges
8. `@payloadcms/next` - 10 edges
9. `isStaff()` - 10 edges
10. `react` - 9 edges

## Surprising Connections (you probably didn't know these)
- `Task 2: content model and access` --references--> `Practice`  [INFERRED]
  docs/superpowers/plans/2026-12-14-phase-1-public-site.md → src/payload-types.ts
- `globalSetup()` --calls--> `seedPlaceholders()`  [EXTRACTED]
  tests/e2e/global-setup.ts → src/seed/placeholder.ts
- `AccordionFixture()` --calls--> `Accordion()`  [EXTRACTED]
  src/app/(site)/dev/accordion/page.tsx → src/components/Accordion.tsx
- `RootLayout()` --calls--> `ActionBar()`  [EXTRACTED]
  src/app/(site)/layout.tsx → src/components/ActionBar.tsx
- `RootLayout()` --calls--> `getPractice`  [EXTRACTED]
  src/app/(site)/layout.tsx → src/lib/content.ts

## Import Cycles
- None detected.

## Communities (28 total, 3 thin omitted)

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
Cohesion: 0.07
Nodes (18): dirname, __filename, nextConfig, @payloadcms/next@3.96.0, @payloadcms/next, importMap, Args, Args (+10 more)

### Community 5 - "payload.config.ts"
Cohesion: 0.15
Nodes (20): payload, isStaff(), publishedOrStaff(), Enquiries, Faqs, Media, Posts, Services (+12 more)

### Community 6 - "payload-types.ts"
Cohesion: 0.05
Nodes (37): next, AccordionFixture(), Accordion(), AccordionItem, Props, Media(), Props, Auth (+29 more)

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
Nodes (17): dependencies, cross-env@^7.0.3, graphql@^16.8.1, gsap@3.15.1, next@16.5.1, payload@3.96.0, @payloadcms/db-postgres@3.96.0, @payloadcms/richtext-lexical@3.96.0 (+9 more)

### Community 11 - "devDependencies"
Cohesion: 0.13
Nodes (15): devDependencies, eslint@^9.16.0, jsdom@28.0.0, prettier@^3.4.2, @testing-library/react@16.3.0, @types/react@19.2.14, @types/react-dom@19.2.3, typescript@5.7.3 (+7 more)

### Community 12 - "(site)/page.tsx"
Cohesion: 0.11
Nodes (26): HomePage(), Approach(), areas, BodyMap(), Faq(), FirstVisit(), steps, Hero() (+18 more)

### Community 13 - "package.json"
Cohesion: 0.17
Nodes (11): description, tsx@4.23.15, @types/node@22.19.9, engines, node, license, name, type (+3 more)

### Community 14 - "scripts"
Cohesion: 0.15
Nodes (13): scripts, build, dev, devsafe, generate:importmap, generate:types, lint, payload (+5 more)

### Community 15 - "Payload Blank Template"
Cohesion: 0.18
Nodes (10): Clone, Collections, Development, Docker, Docker (Optional), How it works, Payload Blank Template, Questions (+2 more)

### Community 16 - "@playwright/test"
Cohesion: 0.14
Nodes (6): @playwright/test@1.63.0, @playwright/test, height(), panel(), widths, LoginOptions

### Community 18 - "(site)/layout.tsx"
Cohesion: 0.10
Nodes (20): react@19.2.9, react, manrope, metadata, RootLayout(), viewport, Footer(), Header() (+12 more)

### Community 19 - "Local development setup"
Cohesion: 0.33
Nodes (5): Local development setup, Neon (hosted, planned), Neon project, PostgreSQL (local), Rules

### Community 20 - "vite-tsconfig-paths"
Cohesion: 0.29
Nodes (6): vite-tsconfig-paths@6.0.5, @vitejs/plugin-react@4.5.2, vitest@4.0.18, vite-tsconfig-paths, @vitejs/plugin-react, vitest

### Community 21 - ".prettierrc.json"
Cohesion: 0.40
Nodes (4): printWidth, semi, singleQuote, trailingComma

### Community 22 - "eslint-config-next"
Cohesion: 0.50
Nodes (3): eslintConfig, eslint-config-next@16.5.1, eslint-config-next

### Community 24 - "access.int.spec.ts"
Cohesion: 0.33
Nodes (4): sharp@^0.35.6, sharp, anon, uid

### Community 25 - "placeholder.ts"
Cohesion: 0.23
Nodes (7): dotenv@16.4.7, dotenv, img(), lexical(), media(), seedPlaceholders(), globalSetup()

### Community 26 - "ActionBar.tsx"
Cohesion: 0.42
Nodes (5): ActionBar(), Book(), digits(), telHref(), whatsappHref()

### Community 27 - "Watch.tsx"
Cohesion: 0.31
Nodes (4): RailVideo, VideoRail(), toEmbedUrl(), Video

## Knowledge Gaps
- **3 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `payload-types.ts` to `@payloadcms/next`, `payload.config.ts`, `dependencies`, `(site)/page.tsx`, `package.json`, `(site)/layout.tsx`, `ActionBar.tsx`, `Watch.tsx`?**
  _High betweenness centrality (0.130) - this node is a cross-community bridge._
- **Should `Phase 1 build plan: public site` be split into smaller, more focused modules?**
  _Cohesion score 0.13333333333333333 - nodes in this community are weakly interconnected._
- **Why does `@payloadcms/richtext-lexical` connect `dependencies` to `payload.config.ts`, `(site)/page.tsx`, `package.json`, `payload-types.ts`?**
  _High betweenness centrality (0.070) - this node is a cross-community bridge._
- **Should `@payloadcms/next` be split into smaller, more focused modules?**
  _Cohesion score 0.06722689075630252 - nodes in this community are weakly interconnected._
- **Why does `payload` connect `payload.config.ts` to `@payloadcms/next`, `dependencies`, `(site)/page.tsx`, `package.json`, `access.int.spec.ts`, `placeholder.ts`?**
  _High betweenness centrality (0.069) - this node is a cross-community bridge._
- **Should `payload-types.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.05180388529139685 - nodes in this community are weakly interconnected._
- **Should `check` be split into smaller, more focused modules?**
  _Cohesion score 0.07692307692307693 - nodes in this community are weakly interconnected._