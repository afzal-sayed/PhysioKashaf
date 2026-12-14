import { test, expect, type Page } from '@playwright/test'

const opacities = (page: Page) =>
  page.locator('[data-reveal]').evaluateAll((els) => els.map((el) => getComputedStyle(el).opacity))

test.describe('reduced motion emulated', () => {
  test.use({ reducedMotion: 'reduce' })

  test('every Reveal child is fully visible and the toggle is locked off', async ({ page }) => {
    await page.goto('/')
    const o = await opacities(page)
    expect(o.length).toBeGreaterThan(0)
    expect(o.every((v) => v === '1')).toBe(true)
    await expect(page.locator('html')).toHaveAttribute('data-motion', 'off')
    await expect(page.getByRole('button', { name: /motion/i })).toBeDisabled()
  })
})

test.describe('JavaScript disabled', () => {
  test.use({ javaScriptEnabled: false })

  test('every Reveal child is visible without JavaScript', async ({ page }) => {
    await page.goto('/')
    const o = await opacities(page)
    expect(o.length).toBeGreaterThan(0)
    expect(o.every((v) => v === '1')).toBe(true)
    await expect(page.locator('h1')).toBeVisible()
  })
})

test('with motion on, a Reveal below the fold fades in when scrolled to', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 640 })
  await page.goto('/')
  const target = page.locator('[data-reveal]').last()
  await expect(page.locator('html')).toHaveAttribute('data-motion', 'on')
  await expect(target).toHaveAttribute('data-reveal', 'hidden')
  await expect.poll(() => target.evaluate((el) => getComputedStyle(el).opacity)).toBe('0')
  await target.scrollIntoViewIfNeeded()
  await expect(target).toHaveAttribute('data-reveal', 'shown')
  await expect.poll(() => target.evaluate((el) => getComputedStyle(el).opacity)).toBe('1')
})

test('the hero heading is never hidden', async ({ page }) => {
  await page.goto('/')
  expect(await page.locator('h1').evaluate((el) => getComputedStyle(el).opacity)).toBe('1')
  await expect(page.locator('h1')).not.toHaveAttribute('data-reveal', 'hidden')
})

test('the motion toggle choice survives a reload', async ({ page }) => {
  await page.goto('/')
  const button = page.getByRole('button', { name: /motion/i })
  await expect(button).toHaveAttribute('aria-pressed', 'true')
  await button.click()
  await expect(page.locator('html')).toHaveAttribute('data-motion', 'off')
  await page.reload()
  await expect(page.locator('html')).toHaveAttribute('data-motion', 'off')
  await expect(page.getByRole('button', { name: /motion/i })).toHaveAttribute('aria-pressed', 'false')
  const o = await opacities(page)
  expect(o.every((v) => v === '1')).toBe(true)
  // turn it back on
  await page.getByRole('button', { name: /motion/i }).click()
  await expect(page.locator('html')).toHaveAttribute('data-motion', 'on')
})

test('the motion button is a 44px touch target', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 })
  await page.goto('/')
  const box = await page.getByRole('button', { name: /motion/i }).boundingBox()
  expect(box!.height).toBeGreaterThanOrEqual(44)
  expect(box!.width).toBeGreaterThanOrEqual(44)
})

test('scroll effects load after idle when motion is on and revert when it is switched off', async ({ page }) => {
  await page.goto('/')
  const html = page.locator('html')
  // GSAP is a separate chunk loaded after the page is idle.
  await expect(html).toHaveAttribute('data-scroll-fx', 'ready', { timeout: 10000 })
  await page.getByRole('button', { name: /motion/i }).click()
  await expect(html).not.toHaveAttribute('data-scroll-fx', 'ready')
  const transform = await page.locator('[data-parallax]').first().evaluate((el) => (el as HTMLElement).style.transform)
  expect(transform).toBe('')
})

test.describe('reduced motion', () => {
  test.use({ reducedMotion: 'reduce' })

  test('scroll effects never load', async ({ page }) => {
    await page.goto('/')
    await page.waitForLoadState('networkidle')
    await page.waitForTimeout(1500)
    await expect(page.locator('html')).not.toHaveAttribute('data-scroll-fx', 'ready')
  })
})
