import { test, expect } from '@playwright/test'

const staticRoutes = ['/about', '/blog', '/media', '/contact', '/privacy', '/terms']
const contentRoutes = ['/services/back-and-neck-pain', '/blog/placeholder-first-post']

test('every public route returns 200 with one h1 and a unique title', async ({ page }) => {
  const titles: string[] = []
  for (const route of [...staticRoutes, ...contentRoutes]) {
    const response = await page.goto(route)
    expect(response?.status(), route).toBe(200)
    await expect(page.locator('h1'), route).toHaveCount(1)
    titles.push(await page.title())
  }
  expect(new Set(titles).size).toBe(titles.length)
  for (const t of titles) expect(t).toMatch(/\S/)
})

test('a draft, an unknown slug and an unknown path return 404 with the site layout', async ({ page }) => {
  for (const route of [
    '/services/does-not-exist',
    '/services/draft-service-placeholder',
    '/blog/does-not-exist',
    '/blog/placeholder-draft-post',
    '/no-such-page',
  ]) {
    const response = await page.goto(route)
    expect(response?.status(), route).toBe(404)
    await expect(page.getByRole('heading', { name: /page not found/i }), route).toBeVisible()
    await expect(page.getByRole('banner'), route).toBeVisible()
  }
})

test('a post shows author, review date and a medical disclaimer', async ({ page }) => {
  await page.goto('/blog/placeholder-first-post')
  await expect(page.getByText(/written by/i)).toBeVisible()
  await expect(page.getByText(/reviewed/i).first()).toBeVisible()
  await expect(page.locator('article').getByText(/not medical advice/i)).toBeVisible()
  await expect(page.locator('article')).toHaveCount(1)
})

test('the blog list shows published posts and never drafts', async ({ page }) => {
  await page.goto('/blog')
  await expect(page.getByRole('link', { name: /placeholder first post/i })).toBeVisible()
  await expect(page.getByText(/placeholder draft post/i)).toHaveCount(0)
})

test('a service page explains when to see a doctor and links to booking', async ({ page }) => {
  await page.goto('/services/back-and-neck-pain')
  await expect(page.getByRole('heading', { name: /when to see a doctor/i })).toBeVisible()
  await expect(page.getByRole('link', { name: /book an assessment/i })).toBeVisible()
  await expect(page.getByRole('navigation', { name: /breadcrumb/i })).toBeVisible()
})

test('the media page filters videos by topic and loads no player until a tap', async ({ page }) => {
  const requests: string[] = []
  page.on('request', (r) => requests.push(r.url()))
  await page.goto('/media')
  await page.waitForLoadState('networkidle')
  const all = await page.locator('main button', { hasText: /play/i }).count()
  expect(all).toBeGreaterThan(1)
  expect(requests.filter((u) => u.includes('example.com'))).toEqual([])
  await page.getByRole('link', { name: 'Knee', exact: true }).click()
  await expect(page).toHaveURL(/topic=Knee/)
  expect(await page.locator('main button', { hasText: /play/i }).count()).toBe(1)
  await expect(page.locator('main iframe')).toHaveCount(0)
})

test('the contact page has call and WhatsApp links and a map link, with no map embed', async ({ page }) => {
  await page.goto('/contact')
  await expect(page.getByRole('link', { name: /^call/i }).first()).toBeVisible()
  await expect(page.getByRole('link', { name: /whatsapp/i }).first()).toBeVisible()
  await expect(page.getByRole('link', { name: /open in maps/i })).toBeVisible()
  await expect(page.locator('iframe')).toHaveCount(0)
})

test('the footer links to every other page and the about page shows the registration number', async ({ page }) => {
  await page.goto('/')
  const footer = page.getByRole('contentinfo')
  for (const name of ['About', 'Blog', 'Videos', 'Contact', 'Privacy', 'Terms']) {
    await expect(footer.getByRole('link', { name })).toBeVisible()
  }
  await page.goto('/about')
  await expect(page.getByText(/registration/i).first()).toBeVisible()
})

test('legal pages are marked as drafts until a lawyer has reviewed them', async ({ page }) => {
  for (const route of ['/privacy', '/terms']) {
    await page.goto(route)
    await expect(page.getByText(/draft.*reviewed by a lawyer/i)).toBeVisible()
  }
})

test('no page scrolls sideways at 320px', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 })
  for (const route of [...staticRoutes, ...contentRoutes]) {
    await page.goto(route)
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
    expect(overflow, route).toBeLessThanOrEqual(0)
  }
})

test('pages read without JavaScript', async ({ browser }) => {
  const ctx = await browser.newContext({ javaScriptEnabled: false })
  const page = await ctx.newPage()
  await page.goto('/blog/placeholder-first-post')
  await expect(page.locator('h1')).toBeVisible()
  await expect(page.locator('article').getByText(/not medical advice/i)).toBeVisible()
  await ctx.close()
})

test('the browser tab icon exists, for browsers that ask for the old and the new kind', async ({ page, request }) => {
  expect((await request.get('/favicon.ico')).status()).toBe(200)
  await page.goto('/')
  for (const href of await page.locator('link[rel~="icon"], link[rel="apple-touch-icon"]').evaluateAll((l) => l.map((e) => (e as HTMLLinkElement).href))) {
    expect((await request.get(href)).status(), href).toBe(200)
  }
})

test('the legal pages say what is stored, how to have it deleted, and that the form is not a booking', async ({ page }) => {
  await page.goto('/privacy')
  const main = page.getByRole('main')
  for (const text of [/how we followed it up/i, /delete it/i, /withdrawing your consent/i, /Data Protection Board of India/i, /under 18/i]) await expect(main.getByText(text).first()).toBeVisible()
  await page.goto('/terms')
  for (const text of [/call 112/i, /a request, not a booking/i, /not medical advice/i]) await expect(main.getByText(text).first()).toBeVisible()
})
