---
name: motion-and-accordion
description: Use when adding or changing any animation, transition, scroll effect or the accordion.
---

- Tokens: `--ease: cubic-bezier(.2,.8,.2,1)`, `--fast: 180ms`, `--mid: 320ms`, `--slow: 700ms`.
- Animate `transform`, `opacity`, `clip-path`. The accordion's row height is the only exception.
- CSS for hover, press and entrance. GSAP only for scroll-linked effects, loaded by `import()` after idle and reverted when motion is off.
- Never hide the hero heading or image in order to animate it in.
- Accordion: button + region, `grid-template-rows` 0fr to 1fr, padding on a child of the clipped element, `inert` when closed, one open at a time. No `<details>`, no library.
- If a build exceeds the JavaScript budget, cut motion first.
- Check: reduced motion, JavaScript disabled, five fast taps, WebKit and Chromium.
