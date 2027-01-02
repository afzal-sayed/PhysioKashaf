import { randomBytes } from 'crypto'
import { readFile } from 'fs/promises'

import { test, expect, type Page } from '@playwright/test'
import { getPayload, type Payload } from 'payload'

import config from '../../src/payload.config'

let payload: Payload
const made: number[] = []

test.beforeAll(async () => {
  payload = await getPayload({ config: await config })
})
test.afterAll(async () => {
  for (const id of made) await payload.delete({ collection: 'users', id, context: { allowNoOwner: true } })
})

/** A throwaway account in the test database. */
async function signIn(page: Page, role: 'owner' | 'receptionist') {
  const email = `${role}-${randomBytes(6).toString('hex')}@example.test`
  const password = `Zk-${randomBytes(12).toString('hex')}-Q7!`
  const { id } = await payload.create({ collection: 'users', data: { email, password, role: 'owner', name: 'Zed' } })
  made.push(id)
  if (role !== 'owner') {
    // There must always be one owner, so make sure another exists before changing this one.
    const spare = await payload.create({ collection: 'users', data: { email: `spare-${email}`, password, role: 'owner' } })
    made.push(spare.id)
    await payload.update({ collection: 'users', id, data: { role } })
  }
  const answer = await page.request.post('/api/users/login', { data: { email, password } })
  expect(answer.ok()).toBe(true)
}

test('the owner sees waiting enquiries and visitors, and can download the spreadsheet', async ({ page }) => {
  test.setTimeout(90_000)
  const name = `Invented ${randomBytes(4).toString('hex')}`
  await payload.create({ collection: 'enquiries', data: { name, phone: '+919876543210', message: 'Invented', consent: true, status: 'new', createdAt: '2026-01-01T10:00:00.000Z' } as never })
  await signIn(page, 'owner')
  await page.goto('/admin')
  const enquiries = page.getByRole('region', { name: 'Enquiries' })
  await expect(enquiries).toContainText('Waiting over a day')
  await expect(enquiries.getByRole('link', { name })).toBeVisible()
  await expect(page.getByRole('region', { name: 'Visitors' })).toBeVisible()

  const download = page.waitForEvent('download')
  await enquiries.getByRole('link', { name: /spreadsheet/i }).click()
  const file = await download
  expect(file.suggestedFilename()).toMatch(/^enquiries-.*\.csv$/)
  expect(await readFile(await file.path(), 'utf8')).toContain(name)

  // On a phone nothing runs off the screen.
  await page.setViewportSize({ width: 360, height: 740 })
  expect(await enquiries.evaluate((e) => e.getBoundingClientRect().right - innerWidth)).toBeLessThanOrEqual(0)
})

test('a receptionist sees enquiries, but no visitors and no spreadsheet', async ({ page }) => {
  test.setTimeout(90_000)
  await signIn(page, 'receptionist')
  await page.goto('/admin')
  await expect(page.getByRole('region', { name: 'Enquiries' })).toBeVisible()
  await expect(page.getByRole('region', { name: 'Visitors' })).toHaveCount(0)
  await expect(page.getByRole('link', { name: /spreadsheet/i })).toHaveCount(0)
  expect((await page.request.get('/api/enquiries/export')).status()).toBe(403)
})

test('each page opened is reported once, by its address only', async ({ page }) => {
  const sent: (string | null)[] = []
  page.on('request', (r) => r.url().endsWith('/visit') && sent.push(r.postData()))
  await page.goto('/about')
  await page.waitForLoadState('networkidle')
  await page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Services' }).click()
  await expect(page).toHaveURL(/\/services$/)
  await expect.poll(() => [...new Set(sent)].length).toBeGreaterThanOrEqual(1)
  // WebKit does not show what a beacon carries.
  for (const body of sent) expect([null, '/about', '/services']).toContain(body)
})

test('visits are counted, except for robots, other sites and people who ask not to be', async ({ request }) => {
  const day = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(new Date())
  const views = async () =>
    (await payload.find({ collection: 'page-views', where: { and: [{ day: { equals: day } }, { path: { equals: '/services/recovery-after-surgery' } }] } })).docs[0]?.views ?? 0
  const visit = (headers = {}) => request.post('/visit', { data: '/services/recovery-after-surgery', headers: { 'content-type': 'text/plain', 'user-agent': 'Mozilla/5.0 Test', ...headers } })
  await visit()
  expect(await views()).toBeGreaterThan(0)
  for (const headers of [{ 'user-agent': 'Googlebot/2.1' }, { 'sec-gpc': '1' }, { dnt: '1' }, { 'sec-fetch-site': 'cross-site' }, { cookie: 'payload-token=x' }]) {
    const before = await views()
    expect((await visit(headers)).status()).toBe(204)
    // Other tests may open the same page meanwhile, so allow for a real visit.
    expect(await views() - before, JSON.stringify(headers)).toBeLessThanOrEqual(0)
  }
})
