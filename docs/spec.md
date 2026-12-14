# Physiotherapy website: structure and build spec

Dec 14, 2026 · @Afzal Sayed

## Goals, scope and assumptions

One Next.js site that wins local patients, takes bookings, shows patients their progress and lets the owner run everything from one admin panel. It must work well on a cheap Android phone on a weak connection.

- **In scope:** portfolio, services, blog, videos and social posts, booking, patient portal, admin panel.
- **Out of scope for version 1:** mobile app, AI chatbot, online consultations, regional languages.
- **Sizing:** 5,000 registered patients, about 100–300 active at once.
- **Assumed:** practice in India; full clinical history and notes stay in a separate clinic records product.
- **Assumed:** the physiotherapist enters clinical measures; patients log only pain score and exercise completion. Self-reported entries are labelled as such.

## Site map and pages

*Diagram: One site with three areas: public, patient portal and admin (site map · 3 areas)*

| Public page | What it holds | Main action |
| --- | --- | --- |
| Home `/` | Who you are, top conditions, clinic timing, latest posts | Book |
| About `/about` | Portfolio, qualification, registration number, photos | Book |
| Services `/services/[condition]` | One page per condition: symptoms, how you treat it, when to see a doctor | Book |
| Blog `/blog/[slug]` | Articles with author, review date and medical disclaimer | Read, then book |
| Media `/media` | YouTube videos and reels, filtered by topic | Watch |
| Book `/book` | Service, date, slot, name, phone, consent | Confirm |
| Contact `/contact` | Map, phone, WhatsApp, form | Call or message |
| Legal `/privacy`, `/terms` | Data use, deletion requests, cancellation policy | Read |

## Patient portal and admin panel

Patients and staff are separate account types; patients can never enter `/admin`.

| Portal screen | Patient can | Patient cannot |
| --- | --- | --- |
| Appointments | Book, reschedule, cancel within the policy | See other people's slots by name |
| My progress | View pain score, range of motion, sessions attended; add pain score | Edit therapist measurements |
| My exercises | View plan and videos, mark as done | Change the plan |
| Profile and data | Update contact details and consent; download data; request correction or deletion | Change their patient ID |

| Admin area | Owner | Receptionist | Content editor |
| --- | --- | --- | --- |
| Appointments, enquiries | Full | Full | None |
| Patients and progress | Full | Name and phone only | None |
| Pages, blog, media | Full | None | Draft and upload |
| Settings and users | Full | None | None |

Build only the Owner role first if nobody else will log in.

## Architecture, data and security

One Next.js application with Payload 3.x, one PostgreSQL database, one deployment.

**Approaches considered**

| Approach | Trade-off | Decision |
| --- | --- | --- |
| WordPress with plugins | Fast and cheap; plugin security risk, weak fit for a patient portal | Rejected |
| Next.js with Payload | One codebase and ready admin; needs a developer and regular patching | Chosen |
| Fully custom React and Node | Full control; months rebuilding logins, editor and media library | Rejected |

| Layer | Choice |
| --- | --- |
| App and admin | Next.js, TypeScript, Payload 3.x; 2 to 4 vCPU, 4 to 8 GB, Mumbai region |
| Database | Managed PostgreSQL with point-in-time recovery |
| Files | Cloudflare R2 or AWS S3; private files use expiring links |
| Delivery | CDN for public pages and images |
| Messages | Email one-time code for patient login; WhatsApp for reminders |
| Payments | Razorpay with UPI |

**Data:** users (staff), patients, appointments, services, posts, media, enquiries, progress entries, exercise plans, consent records, access logs.

**Security rules**

- Deny by default; check on the server that each record belongs to the logged-in patient.
- 2FA for staff through a plugin or an auth layer, since Payload has none built in.
- Lock accounts after 5 failed attempts; rate-limit login and public forms.
- Never cache portal or admin pages on the CDN.
- Record every view and change of patient data.
- Daily encrypted backups in a second location; test a restore monthly.
- Patch critical security issues within 48 hours; install only needed plugins.
- Under-18 accounts need a guardian consent flow.
- DPDP duties for consent, security and breach reporting apply from [13 May 2027](https://protectcomply.com/blog/dpdp-rules-2025-timeline/); build for them now.

## Performance and low-end mobile

Test on a low-end Android phone over slow 4G, not on a laptop. These are build targets, not measured results.

| Measure | Target on mobile |
| --- | --- |
| Largest Contentful Paint | 2.5 s or less |
| Interaction to Next Paint | 200 ms or less |
| Cumulative Layout Shift | 0.1 or less |
| JavaScript on public pages, compressed | Under 170 KB |
| Total first load of the home page | Under 800 KB |

- Render public pages on the server and cache them; refresh when content is published.
- Use React Server Components; add client code only for booking, menus and forms.
- Show a thumbnail for each video or reel and load the player only on tap. This matters most.
- Do not load an Instagram embed script or a live feed on the home page.
- Serve resized AVIF or WebP images with fixed width and height.
- Use one self-hosted font, two weights at most, or the system font.
- Load analytics after the page is usable; skip heavy animation and sliders.
- Fail the build when a page exceeds its size budget, using Lighthouse CI.

## SEO, accessibility and responsive design

Local search and readable, tappable pages matter more than visual effects.

**SEO**

- One page per condition and service, with a unique title and description.
- Structured data: `Physiotherapy` (local business), `BlogPosting`, `VideoObject`, breadcrumbs.
- Sitemap, robots file, canonical URLs, social preview images.
- Google Business Profile with the same name, address and phone as the site.
- Named author, review date and sources on every health article.
- Keep `/portal` and `/admin` out of search results.

**Accessibility: WCAG 2.2 level AA**

- Text contrast 4.5:1 or higher; works at 200% zoom.
- Full keyboard use, visible focus, skip link.
- Labelled form fields and errors explained in words.
- Captions on your videos; alt text required in the admin upload form.
- Progress charts also shown as a table.
- Touch targets at least 44 px, which suits patients with limited movement.
- Test with axe plus manual keyboard and TalkBack passes.

**Responsive**

- Design for 360 px first, then tablet and desktop; nothing breaks at 320 px.
- Fixed bottom bar on phones: Call, WhatsApp, Book.
- Booking in short steps with the phone keypad for numbers.
- Admin usable on a phone for today's appointments.

## Build phases and launch checks

Ship the public site first; open patient progress only after an outside security review. Durations are estimates for part-time work.

| Phase | Delivers | Estimate |
| --- | --- | --- |
| 1 | Public site, admin content, SEO, enquiry form | 3 to 4 weeks |
| 2 | Patient login, booking, reminders, payments | 3 to 4 weeks |
| 3 | Progress, exercise plans, data requests, access logs | 3 to 4 weeks |

**Before launch**

- [ ] Registered with the State Council or NCAHP
- [ ] Patient A cannot open patient B's data (automated test)
- [ ] Two people cannot book the same slot
- [ ] A backup has been restored successfully
- [ ] Performance targets met on a real low-end phone
- [ ] Keyboard and screen reader pass completed
- [ ] Privacy policy and consent text reviewed by a lawyer
