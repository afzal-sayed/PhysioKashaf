---
name: payload-content
description: Use when adding or changing Payload collections, globals, access rules or content queries.
---

- Collections: Users, Media, Services, Posts, Videos, Faqs, Enquiries. Globals: Practice, HomePage.
- Deny by default. Anonymous users read published content only; never `enquiries` or `users`.
- Payload's Local API skips access control unless `overrideAccess: false` is passed. Pass it, with the user, for any request-driven query.
- `Media.alt` is required. Service images are optional and render nothing when absent.
- Pages read through `lib/content.ts`; publishing calls `revalidateTag`.
- Every access rule has a test that proves the refusal, not only the success.
