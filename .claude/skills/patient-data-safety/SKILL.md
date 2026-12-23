---
name: patient-data-safety
description: Use before storing, logging, showing or exporting anything about a person who contacts or visits the practice.
---

- Phase 1 stores enquiries only: name, phone, message, an optional body area and preferred day and time from fixed lists, consent, timestamp, plus staff's status and call notes (no medical details). No diagnosis or history fields.
- Do not log request bodies or phone numbers. No personal data in URLs or analytics.
- Test data is invented. Never copy production data to a laptop, a prompt or `graphify-out/`.
- DPDP duties for consent, security and breach reporting apply from 13 May 2027; build for them now.
- Full clinical records live in a separate records product, not in this site.
