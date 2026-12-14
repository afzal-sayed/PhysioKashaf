import { test, expect } from '@playwright/test'

const widths = [320, 360, 820, 1280]

for (const width of widths) {
  test(`no sideways scroll at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 })
    await page.goto('/')
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    )
    expect(overflow).toBeLessThanOrEqual(0)
  })
}

test('Call, WhatsApp and Book bar shows below 800px', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 780 })
  await page.goto('/')
  const bar = page.getByRole('navigation', { name: 'Quick actions' })
  await expect(bar).toBeVisible()
  for (const name of ['Call', 'WhatsApp', 'Book']) {
    const link = bar.getByRole('link', { name })
    await expect(link).toBeVisible()
    const box = await link.boundingBox()
    expect(box!.height).toBeGreaterThanOrEqual(44)
    expect(box!.width).toBeGreaterThanOrEqual(44)
  }
})

test('quick-actions bar is hidden at 800px and above', async ({ page }) => {
  for (const width of [800, 1280]) {
    await page.setViewportSize({ width, height: 800 })
    await page.goto('/')
    await expect(page.getByRole('navigation', { name: 'Quick actions' })).toBeHidden()
  }
})

test('skip link is the first focus stop and jumps to main content', async ({ page, browserName }) => {
  await page.goto('/')
  if (browserName === 'webkit') {
    // Playwright's WebKit does not tab to links, so check the order in the page instead
    // and focus the link directly.
    const firstLinkText = await page.evaluate(() => document.querySelector('a[href], button')?.textContent)
    expect(firstLinkText).toMatch(/skip to content/i)
    await page.locator('.skip').focus()
  } else {
    await page.keyboard.press('Tab')
  }
  const first = page.locator(':focus')
  await expect(first).toHaveText(/skip to content/i)
  await expect(first).toBeVisible()
  await page.keyboard.press('Enter')
  await expect(page).toHaveURL(/#main$/)
})

test('page has header, main and footer landmarks and one h1', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('banner')).toHaveCount(1)
  await expect(page.getByRole('main')).toHaveCount(1)
  await expect(page.getByRole('contentinfo')).toHaveCount(1)
  await expect(page.locator('h1')).toHaveCount(1)
})
