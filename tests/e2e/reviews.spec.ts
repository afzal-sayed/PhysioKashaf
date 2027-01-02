import { randomBytes } from 'crypto'

import { test, expect, type Page } from '@playwright/test'
import { getPayload, type Payload } from 'payload'

import config from '../../src/payload.config'

let payload: Payload
const tag = randomBytes(4).toString('hex')
const byTag = { name: { contains: tag } }

test.beforeAll(async () => {
  payload = await getPayload({ config: await config })
})
test.afterAll(async () => {
  await payload.delete({ collection: 'reviews', where: byTag })
})
// Each test has its own address, so the hourly limit never blocks the suite.
const octet = () => Math.floor(Math.random() * 254) + 1
const address = () => ({ 'x-forwarded-for': `198.${octet()}.${octet()}.${octet()}` })
test.beforeEach(({ page }) => page.setExtraHTTPHeaders(address()))

async function fill(page: Page, name: string, consent = true) {
  const form = page.locator('#write form')
  await form.getByLabel('Name to show').fill(name)
  await form.getByLabel('Your review').fill('Invented words written by a test, not by a patient.')
  if (consent) await expect(async () => form.getByLabel(/i agree/i).check({ timeout: 4000 })).toPass({ timeout: 20_000 })
  return form
}

test('a visitor reaches the form, sends a review, and it stays hidden until it is approved', async ({ page }) => {
  test.setTimeout(90_000)
  await page.setViewportSize({ width: 360, height: 740 })
  await page.goto('/')
  await page.getByRole('region', { name: 'What patients say' }).getByRole('link', { name: 'Write a review' }).click()
  await expect(page).toHaveURL(/\/reviews#write$/)
  await page.waitForLoadState('networkidle')
  const name = `Visitor ${tag}`
  const form = await fill(page, name)
  await form.getByRole('button', { name: /send review/i }).click()
  await expect(page.getByRole('dialog', { name: /thank you/i })).toContainText(/read it before/i)
  await page.keyboard.press('Escape')
  await expect(form.getByRole('status')).toBeInViewport({ ratio: 1 })

  await page.goto('/reviews')
  await expect(page.getByText(name)).toHaveCount(0)
  const [doc] = (await payload.find({ collection: 'reviews', where: { name: { equals: name } }, draft: true })).docs
  await payload.update({ collection: 'reviews', id: doc.id, data: { _status: 'published' } })
  await page.goto('/reviews')
  await expect(page.getByRole('figure').filter({ hasText: name })).toBeVisible()
})

test('mistakes are explained beside the field and nothing typed is lost', async ({ page }) => {
  await page.goto('/reviews')
  await page.waitForLoadState('networkidle')
  const form = await fill(page, `Keep ${tag}`, false)
  await form.getByRole('button', { name: /send review/i }).click()
  await expect(form.getByText(/tick the box/i)).toBeVisible()
  await expect(form.getByLabel(/i agree/i)).toBeFocused()
  await expect(form.getByLabel('Name to show')).toHaveValue(`Keep ${tag}`)
})

test('the form works without JavaScript', async ({ browser }) => {
  test.setTimeout(90_000)
  const ctx = await browser.newContext({ javaScriptEnabled: false, reducedMotion: 'reduce', extraHTTPHeaders: address() })
  const page = await ctx.newPage()
  await page.goto('/reviews')
  const form = page.locator('#write form')
  await form.getByLabel('Name to show').fill(`No script ${tag}`)
  await form.getByLabel('Your review').fill('Invented words sent without JavaScript.')
  await form.getByLabel(/i agree/i).check()
  await form.getByRole('button', { name: /send review/i }).click()
  await expect(page.getByText(/thank you/i).first()).toBeVisible()
  await ctx.close()
})
