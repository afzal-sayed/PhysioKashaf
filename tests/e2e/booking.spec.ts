import { test, expect, type Page } from '@playwright/test'

const octet = () => Math.floor(Math.random() * 254) + 1
const mobile = () => `9${Math.floor(100000000 + Math.random() * 899999999)}`

test.beforeEach(async ({ page }) => {
  await page.setExtraHTTPHeaders({ 'x-forwarded-for': `203.${octet()}.${octet()}.${octet()}` })
})

async function open(page: Page, path: string) {
  await page.goto(path)
  await page.waitForLoadState('networkidle')
}

const area = (page: Page) => page.locator('#book form').getByLabel(/where does it hurt/i)

test('every Book button leads to the booking form on the contact page', async ({ page }) => {
  for (const path of ['/', '/about', '/services', '/services/back-and-neck-pain', '/blog/placeholder-first-post', '/contact']) {
    await open(page, path)
    const links = await page.locator('a').evaluateAll((all) => all.filter((a) => /^book\b/i.test(a.textContent!.trim())).map((a) => a.getAttribute('href')))
    expect(links.length, path).toBeGreaterThan(1)
    expect(new Set(links), path).toEqual(new Set(['/contact#book']))
  }
})

test('tapping Book on a phone shows the form, not the top of the page', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 780 })
  await open(page, '/services')
  await page.getByRole('navigation', { name: 'Quick actions' }).getByRole('link', { name: 'Book' }).click()
  await expect(page).toHaveURL(/\/contact#book$/)
  await expect(page.getByRole('heading', { name: 'Book an assessment' })).toBeInViewport()
})

test('a booking request with a sore area is sent from the contact page', async ({ page }) => {
  await open(page, '/contact')
  const form = page.locator('#book form')
  await form.getByLabel('Your name').fill('Test Person')
  await form.getByLabel('Mobile number').fill(mobile())
  await area(page).selectOption({ label: 'Lower back' })
  await form.getByLabel('Day', { exact: true }).selectOption({ label: 'Tuesday' })
  await form.getByLabel('Time', { exact: true }).selectOption({ label: 'Evening' })
  await form.getByLabel(/how can we help/i).fill('abc')
  await form.getByLabel(/i agree/i).check()
  await form.getByRole('button', { name: /send/i }).click()
  // An error elsewhere keeps the choice.
  await expect(form.getByText(/at least 5 characters/i)).toBeVisible()
  await expect(area(page)).toHaveValue('lower-back')
  await expect(form.getByLabel('Day', { exact: true })).toHaveValue('tuesday')
  await expect(form.getByLabel('Time', { exact: true })).toHaveValue('evening')
  await form.getByLabel(/how can we help/i).fill(`E2E invented booking ${Date.now()}`)
  await form.getByRole('button', { name: /send/i }).click()
  await expect(page.locator('#book').getByRole('status')).toContainText(/thank you/i)
  await expect(area(page)).toHaveValue('')
})

test('choosing a joint on the body map fills in the area, without putting it in a web address', async ({ page }) => {
  await open(page, '/')
  await page.locator('#pain').getByRole('button', { name: 'Knee' }).last().click()
  const asked: string[] = []
  page.on('request', (r) => asked.push(r.url()))
  await page.locator('#pain').getByRole('link', { name: /book for this/i }).click()
  await expect(page).toHaveURL(/\/contact#book$/)
  await expect(area(page)).toHaveValue('knee')
  expect(asked.filter((u) => /knee/i.test(u))).toEqual([])
  // It is used once: a later visit starts empty.
  await open(page, '/contact')
  await expect(area(page)).toHaveValue('')
})

test('the preferred time is optional, grouped under one question and never a promise', async ({ page }) => {
  await open(page, '/contact')
  const group = page.locator('#book form').getByRole('group', { name: /when suits you\? \(optional\)/i })
  await expect(group.getByLabel('Day', { exact: true })).toHaveValue('')
  await expect(group.getByLabel('Time', { exact: true })).toHaveValue('')
  await expect(group).toContainText(/we will confirm/i)
  await page.setViewportSize({ width: 320, height: 700 })
  for (const name of ['Day', 'Time']) expect((await group.getByLabel(name, { exact: true }).boundingBox())!.height).toBeGreaterThanOrEqual(44)
  await expect(page.locator('#book form').getByText(/i agree/i)).toContainText(/time/i)
  await page.goto('/privacy')
  await expect(page.locator('main')).toContainText(/day and time you prefer/i)
})

test('the area is optional, and the consent and privacy page mention it', async ({ page }) => {
  await open(page, '/contact')
  await expect(page.locator('#book form').getByText(/where does it hurt\? \(optional\)/i)).toBeVisible()
  await expect(page.locator('#book form').getByText(/i agree/i)).toContainText(/area/i)
  await page.goto('/privacy')
  await expect(page.locator('main')).toContainText(/area that hurts, if you choose one/i)
})
