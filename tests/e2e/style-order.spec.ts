import { test, expect } from '@playwright/test'

/**
 * A production build may load the shared styles after a component's own, unlike the development server
 * these tests run on. Loading the shared ones again at the end recreates that: nothing may change.
 */
const routes = ['/', '/about', '/services', '/services/back-and-neck-pain', '/blog', '/blog/placeholder-first-post', '/media', '/placeholder-page', '/reviews', '/social', '/contact', '/privacy', '/dev/details']

for (const width of [360, 1280]) {
  test(`components keep their own look whatever order styles load in, at ${width}px`, async ({ page }) => {
    test.setTimeout(120_000)
    await page.setViewportSize({ width, height: 800 })
    await page.emulateMedia({ reducedMotion: 'reduce' })
    for (const route of routes) {
      await page.goto(route)
      await page.waitForLoadState('networkidle')
      const changed = await page.evaluate(() => {
        const props = ['background-color', 'background-image', 'color', 'display', 'position', 'width', 'padding', 'margin', 'font-size', 'border-radius', 'box-shadow', 'overflow', 'grid-template-columns', 'min-height', 'opacity']
        const all = [...document.querySelectorAll<HTMLElement>('body *')].filter((e) => !e.closest('nextjs-portal'))
        const look = () => all.map((e) => { const c = getComputedStyle(e); return props.map((p) => c.getPropertyValue(p)) })
        const before = look()
        // Component styles carry "-module__" in their class names; the rest is shared.
        const shared = [...document.styleSheets].flatMap((s) => [...s.cssRules]).map((r) => r.cssText).filter((t) => !t.includes('-module__') && !t.startsWith('@font-face'))
        const style = document.createElement('style')
        style.textContent = shared.join('\n')
        document.head.append(style)
        const after = look()
        return all.flatMap((e, i) => props.flatMap((p, k) => (before[i][k] === after[i][k] ? [] : [`${e.tagName.toLowerCase()}#${e.id}.${String(e.getAttribute('class')).slice(0, 60)}: ${p} ${before[i][k].slice(0, 40)} -> ${after[i][k].slice(0, 40)}`])))
      })
      expect.soft(changed.slice(0, 12), route).toEqual([])
    }
  })
}
