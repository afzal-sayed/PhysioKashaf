import { test, expect, type Page } from '@playwright/test'

const btn = (page: Page, text: string) => page.getByRole('button', { name: new RegExp(`^${text}`) })
const panel = (page: Page, id: string) => page.locator(`[data-acc-panel="${id}"]`)
const height = async (page: Page, id: string) => (await panel(page, id).boundingBox())?.height ?? 0

test.beforeEach(async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 780 })
})

test('opening B closes A and aria-expanded matches', async ({ page }) => {
  await page.goto('/dev/accordion')
  await expect(btn(page, 'Question A')).toHaveAttribute('aria-expanded', 'true')
  await btn(page, 'Question B').click()
  await expect(btn(page, 'Question B')).toHaveAttribute('aria-expanded', 'true')
  await expect(btn(page, 'Question A')).toHaveAttribute('aria-expanded', 'false')
  await expect(panel(page, 'a')).toHaveAttribute('data-open', 'false')
  await expect(panel(page, 'b')).toHaveAttribute('data-open', 'true')
})

test('Enter and Space toggle the focused item', async ({ page }) => {
  await page.goto('/dev/accordion')
  const c = btn(page, 'Question C')
  await c.focus()
  await page.keyboard.press('Enter')
  await expect(c).toHaveAttribute('aria-expanded', 'true')
  await page.keyboard.press('Space')
  await expect(c).toHaveAttribute('aria-expanded', 'false')
})

test('a link in a closed panel cannot be focused; it can when open', async ({ page }) => {
  await page.goto('/dev/accordion')
  const link = page.getByRole('link', { name: 'link inside' })
  await link.focus()
  await expect(link).toBeFocused()
  await btn(page, 'Question B').click()
  await expect(panel(page, 'a')).toHaveAttribute('inert', '')
  await expect.poll(async () => {
    await link.focus({ timeout: 500 }).catch(() => {})
    return link.evaluate((el) => document.activeElement === el)
  }).toBe(false)
})

test('mid-transition height is between zero and full, opening and closing', async ({ page }) => {
  await page.goto('/dev/accordion')
  const full = await height(page, 'a')
  expect(full).toBeGreaterThan(20)
  // closing A
  await btn(page, 'Question A').click()
  await page.waitForTimeout(110)
  const closing = await height(page, 'a')
  expect(closing).toBeGreaterThan(0)
  expect(closing).toBeLessThan(full)
  await expect.poll(() => height(page, 'a')).toBe(0)
  // opening A
  await btn(page, 'Question A').click()
  await page.waitForTimeout(110)
  const opening = await height(page, 'a')
  expect(opening).toBeGreaterThan(0)
  expect(opening).toBeLessThan(full)
  await expect.poll(() => height(page, 'a')).toBeCloseTo(full, 0)
})

test('five quick taps end in the state of the last tap', async ({ page }) => {
  await page.goto('/dev/accordion')
  const c = btn(page, 'Question C')
  for (let i = 0; i < 5; i++) await c.click({ delay: 0 })
  await expect(c).toHaveAttribute('aria-expanded', 'true')
  await expect(panel(page, 'c')).toHaveAttribute('data-open', 'true')
  await expect.poll(() => height(page, 'c')).toBeGreaterThan(20)
  await c.click()
  await expect(c).toHaveAttribute('aria-expanded', 'false')
  await expect.poll(() => height(page, 'c')).toBe(0)
})

test('a five-paragraph answer grows fully and nothing is clipped', async ({ page }) => {
  await page.goto('/dev/accordion')
  await btn(page, 'Question B').click()
  await expect(panel(page, 'b')).toHaveAttribute('data-open', 'true')
  await page.waitForTimeout(500)
  const clipped = await panel(page, 'b').evaluate((el) => {
    const last = el.querySelector('[data-last]')!.getBoundingClientRect()
    const box = el.getBoundingClientRect()
    return last.bottom - box.bottom
  })
  expect(clipped).toBeLessThanOrEqual(1)
  await expect(page.locator('[data-last]')).toBeVisible()
  // the long title wraps instead of overflowing
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
  expect(overflow).toBeLessThanOrEqual(0)
})

test('the button is at least 44px tall', async ({ page }) => {
  await page.goto('/dev/accordion')
  const box = await btn(page, 'Question C').boundingBox()
  expect(box!.height).toBeGreaterThanOrEqual(44)
})

test.describe('reduced motion', () => {
  test.use({ reducedMotion: 'reduce' })

  test('the change is instant', async ({ page }) => {
    await page.goto('/dev/accordion')
    const full = await height(page, 'a')
    await btn(page, 'Question A').click()
    await page.waitForTimeout(40)
    expect(await height(page, 'a')).toBe(0)
    await btn(page, 'Question A').click()
    await page.waitForTimeout(40)
    expect(await height(page, 'a')).toBeCloseTo(full, 0)
  })
})

test.describe('JavaScript disabled', () => {
  test.use({ javaScriptEnabled: false })

  test('all answers are readable', async ({ page }) => {
    await page.goto('/dev/accordion')
    await expect(page.locator('[data-last]')).toBeVisible()
    await expect(page.getByText('Answer C.')).toBeVisible()
  })
})
