import { test, expect } from '@playwright/test'

test('sections appear in the prototype order', async ({ page }) => {
  await page.goto('/')
  const ids = await page.evaluate(() =>
    Array.from(document.querySelectorAll('main > section[id]')).map((s) => s.id),
  )
  expect(ids).toEqual(['hero', 'band', 'portfolio', 'approach', 'services', 'pain', 'visit', 'watch', 'faq', 'book'])
})

test('the hero has one h1, a priority image and a Book button', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 780 })
  await page.goto('/')
  await expect(page.locator('h1')).toHaveCount(1)
  const hero = page.locator('#hero img').first()
  await expect(hero).toBeVisible()
  expect(await hero.getAttribute('fetchpriority')).toBe('high')
  await expect(page.locator('#hero').getByRole('link', { name: /book an assessment/i })).toBeVisible()
})

test('the hero uses a portrait crop on phones and a wide crop on desktop', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 780 })
  await page.goto('/')
  const phone = await page.locator('#hero img').first().evaluate((i) => (i as HTMLImageElement).currentSrc)
  expect(decodeURIComponent(phone)).toContain('hero-m')
  await page.setViewportSize({ width: 1280, height: 800 })
  await page.goto('/')
  const desktop = await page.locator('#hero img').first().evaluate((i) => (i as HTMLImageElement).currentSrc)
  expect(decodeURIComponent(desktop)).not.toContain('hero-m')
})

test('tapping Knee on the body map shows the knee checks and the urgent-care note', async ({ page }) => {
  await page.goto('/')
  const panel = page.locator('#pain [aria-live="polite"]')
  await page.locator('#pain').getByRole('button', { name: 'Knee', exact: true }).first().click()
  await expect(panel.getByRole('heading', { name: 'Knee' })).toBeVisible()
  await expect(panel.getByText('Walking and stair pattern')).toBeVisible()
  await expect(panel.getByText(/needs a doctor urgently/i)).toBeVisible()
  await page.locator('#pain').getByRole('button', { name: 'Shoulder', exact: true }).first().click()
  await expect(panel.getByRole('heading', { name: 'Shoulder' })).toBeVisible()
  await expect(panel.getByText('Walking and stair pattern')).toHaveCount(0)
})

test('the body map buttons are 44px touch targets', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 780 })
  await page.goto('/')
  const buttons = page.locator('#pain button')
  const n = await buttons.count()
  expect(n).toBeGreaterThan(4)
  for (let i = 0; i < n; i++) {
    const box = await buttons.nth(i).boundingBox()
    expect(box!.height).toBeGreaterThanOrEqual(44)
    expect(box!.width).toBeGreaterThanOrEqual(44)
  }
})

test('no video player loads before a tap, and one loads after', async ({ page }) => {
  const requests: string[] = []
  page.on('request', (r) => requests.push(r.url()))
  await page.goto('/')
  await page.waitForLoadState('networkidle')
  await expect(page.locator('#watch iframe')).toHaveCount(0)
  expect(requests.filter((u) => u.includes('example.com'))).toEqual([])
  await page.locator('#watch').getByRole('button', { name: /play/i }).first().click()
  await expect(page.locator('#watch iframe')).toHaveCount(1)
})

test('a service without an image renders no image box', async ({ page }) => {
  await page.goto('/')
  const noImage = page.locator('#services [data-acc-panel]').filter({ hasText: 'Back and neck pain placeholder' })
  await expect(noImage).toHaveCount(1)
  await expect(noImage.locator('figure, img')).toHaveCount(0)
  const withImage = page.locator('#services [data-acc-panel]').filter({ hasText: 'Sports injuries placeholder' })
  await expect(withImage.locator('img')).toHaveCount(1)
})

test('services and questions render as accordions with the first service open', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('#services [aria-expanded="true"]')).toHaveCount(1)
  await expect(page.locator('#faq [data-acc-panel]')).not.toHaveCount(0)
})

test('layout shift stays at or below 0.1 on a phone', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 780 })
  await page.addInitScript(() => {
    ;(window as unknown as { __cls: number }).__cls = 0
    new PerformanceObserver((list) => {
      for (const e of list.getEntries() as unknown as { value: number; hadRecentInput: boolean }[]) {
        if (!e.hadRecentInput) (window as unknown as { __cls: number }).__cls += e.value
      }
    }).observe({ type: 'layout-shift', buffered: true })
  })
  await page.goto('/')
  await page.waitForLoadState('networkidle')
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 400) {
      window.scrollTo(0, y)
      await new Promise((r) => setTimeout(r, 60))
    }
  })
  const cls = await page.evaluate(() => (window as unknown as { __cls: number }).__cls)
  expect(cls).toBeLessThanOrEqual(0.1)
})

test('there is no sideways scroll on the full home page at 320px', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 })
  await page.goto('/')
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
  expect(overflow).toBeLessThanOrEqual(0)
})

test('content shows without JavaScript', async ({ browser }) => {
  const ctx = await browser.newContext({ javaScriptEnabled: false })
  const page = await ctx.newPage()
  await page.goto('http://localhost:3000/')
  await expect(page.locator('h1')).toBeVisible()
  await expect(page.locator('#services').getByText('Sports injuries placeholder')).toBeVisible()
  await expect(page.locator('#faq').getByText(/placeholder/i).first()).toBeVisible()
  await ctx.close()
})
