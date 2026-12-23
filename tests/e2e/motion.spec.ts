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

test('scroll effects are CSS only and stop with the Motion button', async ({ page }) => {
  await page.goto('/')
  const name = () => page.locator('[data-parallax]').first().evaluate((el) => getComputedStyle(el).animationName)
  expect(await name()).not.toBe('none')
  await page.getByRole('button', { name: /motion/i }).click()
  await expect.poll(name).toBe('none')
})
