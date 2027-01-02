import { readFileSync } from 'fs'
import { createRequire } from 'module'

import { test, expect, type Page } from '@playwright/test'

const axeSource = readFileSync(createRequire(import.meta.url).resolve('axe-core/axe.min.js'), 'utf8')

const routes = [
  '/',
  '/about',
  '/services',
  '/services/back-and-neck-pain',
  '/blog',
  '/blog/placeholder-first-post',
  '/blog/category/exercises-at-home',
  '/media',
  '/placeholder-page',
  '/reviews',
  '/social',
  '/contact',
  '/privacy',
  '/terms',
  '/no-such-page',
  '/dev/details', // the closure notice and the fees
]

type Finding = { id: string; impact: string | null; help: string; nodes: string[] }

/** Every WCAG 2.2 A and AA problem axe can find on the page as it is now, plus its best practices. */
async function problems(page: Page): Promise<Finding[]> {
  await page.evaluate(axeSource)
  return page.evaluate(async () => {
    // @ts-expect-error axe is added to the page by the line above
    const result = await window.axe.run(document, {
      runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'],
      resultTypes: ['violations'],
    })
    // axe takes the page colour as the background of topics that have slid outside their dark section.
    for (const v of result.violations) {
      if (v.id === 'color-contrast') v.nodes = v.nodes.filter((n: { target: string[] }) => !document.querySelector(n.target[0])?.closest('[data-marquee]'))
    }
    return result.violations.filter((v: { nodes: unknown[] }) => v.nodes.length).map((v: { id: string; impact: string; help: string; nodes: { target: string[]; failureSummary: string }[] }) => ({
      id: v.id,
      impact: v.impact,
      help: v.help,
      nodes: v.nodes.map((n) => `${n.target.join(' ')} | ${n.failureSummary.split('\n')[1]?.trim()}`),
    }))
  })
}

async function open(page: Page, route: string) {
  await page.goto(route)
  await page.waitForLoadState('networkidle')
}

test.use({ reducedMotion: 'reduce' })

for (const width of [360, 1280]) {
  test(`no page has an accessibility problem at ${width}px`, async ({ page }) => {
    test.setTimeout(120_000)
    await page.setViewportSize({ width, height: 800 })
    for (const route of routes) {
      await open(page, route)
      expect.soft(await problems(page), route).toEqual([])
      // A label or description that points to a repeated id can announce the wrong text.
      const repeated = await page.evaluate(() => {
        const ids = [...document.querySelectorAll('[id]')].map((e) => e.id)
        return ids.filter((id, i) => ids.indexOf(id) !== i)
      })
      expect.soft(repeated, `${route}: repeated ids`).toEqual([])
    }
  })
}

test('opened parts of the page have no accessibility problem either', async ({ page }) => {
  test.setTimeout(90_000)
  await page.setViewportSize({ width: 360, height: 800 })
  await open(page, '/')

  // By keyboard: Safari does not focus a button that is clicked.
  await page.getByRole('button', { name: 'Menu', exact: true }).press('Enter')
  await expect(page.getByRole('navigation', { name: 'Site menu' })).toBeVisible()
  expect.soft(await problems(page), 'menu').toEqual([])
  await page.keyboard.press('Escape')
  await expect(page.getByRole('button', { name: 'Menu', exact: true })).toBeFocused()

  await page.locator('#services [aria-expanded="false"]').first().click()
  await page.locator('#pain').getByRole('button', { name: 'Knee' }).last().click()
  await page.locator('#book form').getByRole('button', { name: /send enquiry/i }).click()
  await expect(page.locator('#book form [aria-invalid="true"]')).toHaveCount(4)
  expect.soft(await problems(page), 'service, body map and form errors').toEqual([])
})

for (const width of [360, 1280]) {
  test(`every stop of the Tab key has a name, shows the focus and is not covered at ${width}px`, async ({ page, browserName }) => {
    test.skip(browserName === 'webkit', 'Safari moves through links with Option+Tab')
    test.setTimeout(150_000)
    await page.setViewportSize({ width, height: 800 })
    for (const route of routes) {
      await open(page, route)
      const bad: string[] = []
      let stops = 0
      for (; stops < 150; stops++) {
        await page.keyboard.press('Tab')
        // The development server adds its own button; it is not on the real site.
        if (await page.evaluate(() => document.activeElement?.tagName === 'NEXTJS-PORTAL')) continue
        const stop = await page.evaluate(() => {
          const el = document.activeElement as HTMLElement | null
          if (!el || el === document.body) return null
          if (el.dataset.seen) return null
          el.dataset.seen = '1'
          const line = (s: CSSStyleDeclaration) => s.outlineStyle !== 'none' && parseFloat(s.outlineWidth) >= 2
          const shown = line(getComputedStyle(el)) || line(getComputedStyle(el, '::after')) || line(getComputedStyle(el, '::before'))
          const r = el.getBoundingClientRect()
          const points = [0.1, 0.5, 0.9].flatMap((x) => [0.1, 0.5, 0.9].map((y) => [r.x + r.width * x, r.y + r.height * y]))
          const reached = points.some(([x, y]) => {
            const hit = document.elementFromPoint(x, y)
            return hit && (el.contains(hit) || (hit as Element).closest('label')?.contains(el))
          })
          const name = el.getAttribute('aria-label') || el.textContent?.trim() || (el as HTMLInputElement).labels?.[0]?.textContent
          return { what: `${el.tagName} "${name?.slice(0, 40)}"`, name: Boolean(name), shown, reached }
        })
        if (!stop) break
        if (!stop.name) bad.push(`${stop.what}: no name`)
        if (!stop.shown) bad.push(`${stop.what}: focus not visible`)
        if (!stop.reached) bad.push(`${stop.what}: covered or off screen`)
      }
      expect.soft(stops, `${route}: Tab reached too few places`).toBeGreaterThan(5)
      expect.soft(bad, route).toEqual([])
    }
  })
}

test('playing a video keeps the keyboard focus on it', async ({ page }) => {
  await page.route('https://example.com/**', (route) => route.fulfill({ contentType: 'text/html', body: '<title>Player</title>' }))
  await open(page, '/media')
  await page.locator('main button', { hasText: /play/i }).first().press('Enter')
  await expect(page.locator('main iframe')).toBeFocused()
})

test('high-contrast mode keeps every control visible and nothing covers the headings', async ({ page, browserName }) => {
  test.skip(browserName === 'webkit', 'Windows high-contrast themes do not reach Safari')
  await page.emulateMedia({ forcedColors: 'active', reducedMotion: 'reduce' })
  await open(page, '/')
  await expect(page.locator('#move .giant')).toBeHidden()
  const css = (selector: string, name: string, pseudo?: string) =>
    page.locator(selector).first().evaluate((el, [n, p]) => getComputedStyle(el, p).getPropertyValue(n!), [name, pseudo])
  expect(await css('#move input[type="range"]', 'appearance')).toBe('auto')
  expect(await css('#move [data-reading]', 'forced-color-adjust')).toBe('none')
  expect(await css('#pain button[aria-label="Neck"]', 'border-top-width', '::after')).toBe('3px')
  expect(await css('#move [aria-pressed="true"]', 'outline-style')).toBe('solid')
})

test('the Motion button also stops smooth scrolling', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await open(page, '/')
  const scrolling = () => page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior)
  expect(await scrolling()).toBe('smooth')
  await page.getByRole('button', { name: /motion/i }).click()
  expect(await scrolling()).toBe('auto')
})
