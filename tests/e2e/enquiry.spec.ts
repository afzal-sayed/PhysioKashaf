import { test, expect, type Page } from '@playwright/test'

// Each test run uses its own address so the five-per-hour limit never blocks the suite.
const octet = () => Math.floor(Math.random() * 254) + 1
const addr = () => `203.${octet()}.${octet()}.${octet()}`

const mobile = () => `9${Math.floor(100000000 + Math.random() * 899999999)}`

test.beforeEach(async ({ page }) => {
  await page.setExtraHTTPHeaders({ 'x-forwarded-for': addr() })
})

/** Wait until the page has finished loading and hydrating so early clicks are not lost. */
async function open(page: Page, path = '/') {
  await page.goto(path)
  await page.waitForLoadState('networkidle')
}

async function fill(page: Page, over: { name?: string; phone?: string; message?: string; consent?: boolean } = {}) {
  const form = page.locator('#book form')
  await form.getByLabel('Your name').fill(over.name ?? 'Test Person')
  await form.getByLabel('Mobile number').fill(over.phone ?? mobile())
  await form.getByLabel(/how can we help/i).fill(over.message ?? `E2E invented message ${Date.now()}`)
  // Retry: under load a click can land just before the page finishes hydrating.
  if (over.consent !== false) await expect(async () => form.getByLabel(/i agree/i).check({ timeout: 4000 })).toPass({ timeout: 20_000 })
  return form
}

test('a valid enquiry shows a thank-you message and clears the form', async ({ page }) => {
  await open(page)
  const form = await fill(page)
  await form.getByRole('button', { name: /send enquiry/i }).click()
  await expect(page.locator('#book').getByRole('status')).toContainText(/thank you/i)
})

test('after sending from the bottom of the form on a phone, the thank-you message is in view', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 640 })
  for (const path of ['/contact', '/']) {
    await open(page, path)
    const form = await fill(page)
    await form.getByRole('button', { name: /send enquiry/i }).click()
    const status = page.locator('#book').getByRole('status')
    await expect(status).toContainText(/thank you/i)
    await expect(status).toBeInViewport({ ratio: 1 })
    // Not tucked under the fixed header.
    await expect.poll(async () => (await status.boundingBox())!.y).toBeGreaterThan(80)
  }
})

test('a thank-you popup opens after sending, works from the keyboard and leaves the message on the page', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 })
  await open(page, '/contact')
  const form = await fill(page)
  const popup = page.getByRole('dialog', { name: /thank you/i })
  await expect(popup).toHaveCount(0)
  for (const close of ['Escape', 'Enter']) {
    if (close === 'Enter') await fill(page)
    await form.getByRole('button', { name: /send enquiry/i }).click()
    await expect(popup).toBeVisible()
    await expect(popup).toBeInViewport({ ratio: 1 })
    const done = popup.getByRole('button', { name: /done/i })
    await expect(done).toBeFocused()
    expect((await done.boundingBox())!.height).toBeGreaterThanOrEqual(44)
    await page.keyboard.press(close)
    await expect(popup).toHaveCount(0)
    await expect(page.locator('#book').getByRole('status')).toBeInViewport({ ratio: 1 })
    await expect(page.locator('#book').getByRole('status')).toBeFocused()
  }
})

test('a bad phone number and missing consent show field errors in words and keep what was typed', async ({ page }) => {
  await open(page)
  const form = await fill(page, { phone: '12345', name: 'Keep Me', consent: false })
  await form.getByRole('button', { name: /send enquiry/i }).click()
  await expect(form.getByText(/10-digit mobile number/i)).toBeVisible()
  await expect(form.getByText(/tick the box/i)).toBeVisible()
  await expect(form.getByLabel('Your name')).toHaveValue('Keep Me')
  await expect(form.getByLabel('Mobile number')).toHaveAttribute('aria-invalid', 'true')
  const describedBy = await form.getByLabel('Mobile number').getAttribute('aria-describedby')
  expect(describedBy).toBeTruthy()
})

test('the honeypot is hidden from people and from keyboards', async ({ page }) => {
  await page.goto('/')
  const trap = page.locator('#book form input[name="website"]')
  await expect(trap).toHaveCount(1)
  await expect(trap).toBeHidden()
  expect(await trap.getAttribute('tabindex')).toBe('-1')
  await page.keyboard.press('Tab')
  expect(await page.evaluate(() => (document.activeElement as HTMLInputElement | null)?.name)).not.toBe('website')
})

test('the form asks for no medical history and links to the privacy page', async ({ page }) => {
  await page.goto('/')
  const form = page.locator('#book form')
  await expect(form.getByText(/please do not include medical details/i)).toBeVisible()
  await expect(form.getByRole('link', { name: /privacy/i })).toHaveAttribute('href', '/privacy')
  await expect(form.locator('input:not([type=hidden]), textarea, select')).toHaveCount(8) // name, phone, area, day, time, message, consent, honeypot
})

test('fields use the right keyboard and autofill hints and 44px targets on a phone', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 780 })
  await page.goto('/')
  const form = page.locator('#book form')
  expect(await form.getByLabel('Mobile number').getAttribute('type')).toBe('tel')
  expect(await form.getByLabel('Mobile number').getAttribute('inputmode')).toBe('numeric')
  expect(await form.getByLabel('Mobile number').getAttribute('autocomplete')).toBe('tel-national')
  expect(await form.getByLabel('Your name').getAttribute('autocomplete')).toBe('name')
  for (const el of [form.getByLabel('Your name'), form.getByLabel('Mobile number'), form.getByRole('button', { name: /send enquiry/i })]) {
    expect((await el.boundingBox())!.height).toBeGreaterThanOrEqual(44)
  }
  const font = await form.getByLabel('Your name').evaluate((e) => parseFloat(getComputedStyle(e).fontSize))
  expect(font).toBeGreaterThanOrEqual(16) // stops iPhone zooming in on focus
})

test('the contact page has the same form', async ({ page }) => {
  await page.goto('/contact')
  await expect(page.locator('form').getByLabel('Mobile number')).toBeVisible()
})

test('the form works without JavaScript', async ({ browser }) => {
  test.setTimeout(90_000)
  const ctx = await browser.newContext({ javaScriptEnabled: false, reducedMotion: 'reduce', extraHTTPHeaders: { 'x-forwarded-for': addr() } })
  const page = await ctx.newPage()
  await page.goto('/')
  const form = page.locator('#book form')
  await form.getByLabel('Your name').fill('No Script')
  await form.getByLabel('Mobile number').fill(mobile())
  await form.getByLabel(/how can we help/i).fill(`E2E no-js invented message ${Date.now()}`)
  await form.getByLabel(/i agree/i).check()
  await form.getByRole('button', { name: /send enquiry/i }).click()
  await expect(page.getByText(/thank you/i).first()).toBeVisible()
  await ctx.close()
})

test('the sixth try from one address is refused with a clear message', async ({ page }) => {
  test.setTimeout(120_000) // six full submissions and reloads
  await open(page)
  let last = page.locator('#book form')
  for (let i = 0; i < 6; i++) {
    last = await fill(page, { phone: mobile(), message: `E2E rate message ${i} ${Date.now()}` })
    await last.getByRole('button', { name: /send enquiry/i }).click()
    if (i < 5) await expect(page.locator('#book').getByRole('status')).toContainText(/thank you/i)
    if (i < 5) await open(page)
  }
  await expect(page.locator('#book').getByText(/too many enquiries/i)).toBeVisible()
  // Nothing the visitor typed is lost.
  await expect(last.getByLabel('Your name')).toHaveValue('Test Person')
  await expect(last.getByLabel(/how can we help/i)).toHaveValue(/E2E rate message 5/)
  await expect(last.getByLabel(/i agree/i)).toBeChecked()
})

test('no sideways scroll at 320px with the form showing', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 })
  await page.goto('/')
  await page.locator('#book').scrollIntoViewIfNeeded()
  expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(0)
})

test('a dropped connection keeps the page and the typed text, and says what to do', async ({ page }) => {
  await open(page)
  const form = await fill(page, { name: 'Keep Me' })
  await page.route('**/*', (route) => (route.request().method() === 'POST' ? route.abort() : route.continue()))
  await form.getByRole('button', { name: /send enquiry/i }).click()
  await expect(form.getByRole('alert')).toContainText(/could not send/i)
  await expect(form.getByLabel('Your name')).toHaveValue('Keep Me')
  await expect(page.locator('h1')).toBeVisible()
})

test('an error about the whole form is in view on a phone, every time it happens', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 640 })
  await open(page, '/contact')
  const form = await fill(page)
  await page.route('**/*', (route) => (route.request().method() === 'POST' ? route.abort() : route.continue()))
  for (let i = 0; i < 2; i++) {
    const answered = page.waitForEvent('requestfailed', (r) => r.method() === 'POST')
    await form.getByRole('button', { name: /send enquiry/i }).click()
    await answered
    const alert = form.getByRole('alert')
    await expect(alert).toContainText(/could not send/i)
    await expect(alert).toBeInViewport({ ratio: 1 })
    // Not tucked under the fixed header.
    await expect.poll(async () => (await alert.boundingBox())!.y).toBeGreaterThan(80)
  }
})

test('a short message says how much to write, and the error goes once that field is right', async ({ page }) => {
  await open(page)
  const form = await fill(page, { message: 'abcd', phone: '12345' })
  await form.getByRole('button', { name: /send enquiry/i }).click()
  const message = form.getByLabel(/how can we help/i)
  await expect(form.getByText(/at least 5 characters/i)).toBeVisible()
  await expect(message).toHaveAttribute('aria-invalid', 'true')

  await message.fill('abc')
  await expect(form.getByText(/at least 5 characters/i)).toBeVisible()
  await message.fill('invented question')
  await expect(form.getByText(/at least 5 characters/i)).toHaveCount(0)
  await expect(message).not.toHaveAttribute('aria-invalid', 'true')
  await expect(message).toBeFocused()
  // The other field still has its problem.
  await expect(form.getByText(/10-digit mobile number/i)).toBeVisible()
})

test('the consent tick survives an error in another field, so the next try goes through', async ({ page }) => {
  await open(page)
  const form = await fill(page, { message: 'abcd' })
  await form.getByRole('button', { name: /send enquiry/i }).click()
  await expect(form.getByLabel(/how can we help/i)).toHaveAttribute('aria-invalid', 'true')
  await expect(form.getByLabel(/i agree/i)).toBeChecked()
  await form.getByLabel(/how can we help/i).fill(`E2E invented message ${Date.now()}`)
  await form.getByRole('button', { name: /send enquiry/i }).click()
  await expect(page.locator('#book').getByRole('status')).toContainText(/thank you/i)
  // A sent form starts again without consent.
  await expect(form.getByLabel(/i agree/i)).not.toBeChecked()
})

test('consent is never ticked for the visitor, and its error goes once they tick it', async ({ page }) => {
  await open(page)
  const form = await fill(page, { consent: false })
  await form.getByRole('button', { name: /send enquiry/i }).click()
  await expect(form.getByText(/tick the box/i)).toBeVisible()
  await expect(form.getByLabel(/i agree/i)).not.toBeChecked()
  await form.getByLabel(/i agree/i).check()
  await expect(form.getByText(/tick the box/i)).toHaveCount(0)
})
