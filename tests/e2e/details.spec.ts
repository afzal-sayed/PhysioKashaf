import { test, expect } from '@playwright/test'

// The details fixture shows each piece with its own data, so no test has to change the shared clinic details.
const fixture = '/dev/details'

test('a notice shows on its days only, and the browser corrects a page built earlier', async ({ page }) => {
  await page.goto(fixture)
  const notices = page.getByRole('complementary', { name: 'Notice' })
  await expect(notices.filter({ hasText: 'Current notice' })).toBeVisible()
  await expect(notices.filter({ hasText: 'Ended, but built while it was showing' })).toHaveCount(0)
  await expect(notices.filter({ hasText: 'Not started' })).toHaveCount(0)
  await page.goto(`${fixture}?late`)
  await expect(notices.filter({ hasText: 'Started after the page was built' })).toBeVisible()
})

test('the notice shows without JavaScript', async ({ browser }) => {
  const ctx = await browser.newContext({ javaScriptEnabled: false })
  const page = await ctx.newPage()
  await page.goto(fixture)
  await expect(page.getByText('Current notice')).toBeVisible()
  await ctx.close()
})

test('fees are a list of names, details and prices in rupees', async ({ page }) => {
  await page.goto(fixture)
  const fees = page.getByRole('region', { name: 'Fees' })
  await expect(fees).toHaveCount(1) // the empty one is not drawn
  await expect(fees.getByRole('term')).toHaveText([/First visit/, /Follow-up/, /Short call/])
  await expect(fees).toContainText('45 minutes')
  await expect(fees).toContainText('₹1,200')
  await expect(fees).toContainText('Free')
  await expect(fees).toContainText('Cash and UPI')
})

test('reviews are quotes with the name and, when given, the service', async ({ page }) => {
  await page.goto(fixture)
  const cards = page.getByRole('region', { name: 'What patients say' }).getByRole('figure')
  await expect(cards).toHaveCount(2)
  await expect(cards.first()).toContainText('Test name A')
  await expect(cards.first()).toContainText('Back and neck pain')
  await page.goto('/')
  await expect(page.getByRole('region', { name: 'What patients say' })).toHaveCount(0) // none published
})

test('nothing runs off a 320px screen', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 })
  await page.goto(fixture)
  expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(0)
})

test('with no fees or notice entered, the real pages show neither', async ({ page }) => {
  await page.goto('/services')
  await expect(page.getByRole('region', { name: 'Fees' })).toHaveCount(0)
  await expect(page.getByRole('complementary', { name: 'Notice' })).toHaveCount(0)
})
