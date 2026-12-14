---
name: release-checks
description: Use before saying a task or release is done.
---

1. Type check, unit tests, end-to-end tests (Chromium and WebKit) and build all pass. Quote the output.
2. No sideways scroll at 320, 360, 820 and 1280 px.
3. Lighthouse mobile budgets and axe checks pass.
4. No `.env*` or secrets staged.
5. Before launch: real iPhone and low-end Android, a restored backup, placeholders replaced, 2FA on staff logins.
