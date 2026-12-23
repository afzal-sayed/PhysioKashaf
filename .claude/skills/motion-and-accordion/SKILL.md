---
name: motion-and-accordion
description: Use when adding or changing any animation, transition, scroll effect or the accordion.
---

- Tokens: `--ease: cubic-bezier(.2,.8,.2,1)`, `--fast: 180ms`, `--mid: 320ms`, `--slow: 700ms`.
- Animate `transform`, `opacity`, `clip-path`. The accordion's row height is the only exception.
- CSS for everything. Scroll-linked effects live in `src/app/(site)/scroll.css` behind `@supports (animation-timeline: view())`, reduced motion and `html[data-motion='on']`; elements opt in with `data-fx`. Without support the finished layout shows.
- A view timeline attaches to the nearest scroll container, so ancestors use `overflow: clip`, never `hidden`.
- Cursor effects go through the one listener in `PointerEffects` (`.btn`, `data-tilt`, `data-cursor`, `data-preview`).
- Never hide the hero heading or image in order to animate it in.
- Accordion: button + region, `grid-template-rows` 0fr to 1fr, padding on a child of the clipped element, `inert` when closed, one open at a time. No `<details>`, no library.
- If a build exceeds the JavaScript budget, cut motion first.
- Check: reduced motion, JavaScript disabled, five fast taps, WebKit and Chromium.
