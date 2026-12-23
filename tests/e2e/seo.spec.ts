import { test, expect, type APIRequestContext } from '@playwright/test'

const routes = [
  '/',
  '/about',
  '/services',
  '/services/back-and-neck-pain',
  '/blog',
  '/blog/placeholder-first-post',
  '/media',
  '/contact',
  '/privacy',
  '/terms',
]

/** The page as a crawler first receives it: raw HTML, no scripts run. */
async function head(request: APIRequestContext, route: string) {
  const html = await (await request.get(route)).text()
  return html.slice(0, html.indexOf('</head>'))
}

const attr = (html: string, tag: RegExp, name: string) => {
  const found = html.match(tag)?.[0].match(new RegExp(`${name}="([^"]*)"`))?.[1]
  return found?.replaceAll('&amp;', '&')
}

async function structured(request: APIRequestContext, route: string): Promise<Record<string, unknown>[]> {
  const html = await (await request.get(route)).text()
  return [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)].map((m) => JSON.parse(m[1]))
}

test('every page has its own canonical address, description and social image', async ({ request, baseURL }) => {
  const images = new Set<string>()
  for (const route of routes) {
    const html = await head(request, route)
    const canonical = attr(html, /<link rel="canonical"[^>]*>/, 'href')
    expect(canonical?.replace(/\/$/, ''), route).toBe(`${baseURL}${route}`.replace(/\/$/, ''))
    expect(attr(html, /<meta name="description"[^>]*>/, 'content'), route).toMatch(/\S/)
    expect(attr(html, /<meta name="twitter:card"[^>]*>/, 'content'), route).toBe('summary_large_image')
    const image = attr(html, /<meta property="og:image"[^>]*>/, 'content')
    expect(image, route).toContain(baseURL!)
    images.add(image!)
  }
  for (const image of images) {
    const response = await request.get(image)
    expect(response.status(), image).toBe(200)
    // Some apps cannot show WebP or AVIF previews.
    expect(response.headers()['content-type'], image).toMatch(/image\/(png|jpeg)/)
  }
})

test('a filtered video list points to the full list', async ({ request, baseURL }) => {
  expect(attr(await head(request, '/media?topic=Knee'), /<link rel="canonical"[^>]*>/, 'href')).toBe(`${baseURL}/media`)
})

test('a missing page is kept out of search results', async ({ request }) => {
  const html = await (await request.get('/blog/placeholder-draft-post')).text()
  expect(html).toMatch(/<meta name="robots" content="noindex/)
  expect(html).not.toContain('rel="canonical"')
})

test('robots.txt blocks the private areas but not the photos, and names the sitemap', async ({ request, baseURL }) => {
  const response = await request.get('/robots.txt')
  expect(response.status()).toBe(200)
  const text = await response.text()
  for (const line of ['Disallow: /admin', 'Disallow: /portal', 'Disallow: /api/', 'Allow: /api/media/file/', `Sitemap: ${baseURL}/sitemap.xml`]) {
    expect(text).toContain(line)
  }
})

test('the sitemap lists every public page and no drafts', async ({ request, baseURL }) => {
  const response = await request.get('/sitemap.xml')
  expect(response.status()).toBe(200)
  const xml = await response.text()
  const urls = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1].replace(/\/$/, ''))
  for (const route of routes) expect(urls).toContain(`${baseURL}${route}`.replace(/\/$/, ''))
  expect(xml).not.toMatch(/draft|\/admin|\/dev\//)
})

test('the home and contact pages describe the clinic', async ({ request }) => {
  for (const route of ['/', '/contact']) {
    const clinic = (await structured(request, route)).find((d) => d['@type'] === 'Physiotherapy')
    expect(clinic, route).toMatchObject({ '@context': 'https://schema.org', name: expect.stringMatching(/\S/) })
    expect(JSON.stringify(clinic), route).not.toMatch(/\[[A-Z]/)
  }
})

test('an article, its breadcrumbs and the videos are described', async ({ request, baseURL }) => {
  const article = await structured(request, '/blog/placeholder-first-post')
  expect(article.find((d) => d['@type'] === 'BlogPosting')).toMatchObject({
    headline: 'Placeholder first post: easing a stiff neck',
    mainEntityOfPage: `${baseURL}/blog/placeholder-first-post`,
  })
  expect(article.find((d) => d['@type'] === 'BreadcrumbList')).toMatchObject({
    itemListElement: [{ position: 1 }, { position: 2, item: `${baseURL}/blog` }, { position: 3, name: 'Placeholder first post: easing a stiff neck' }],
  })
  const videos = (await structured(request, '/media')).filter((d) => d['@type'] === 'VideoObject')
  expect(videos.length).toBeGreaterThan(1)
})

test('the services page lists every service, and the menu and breadcrumbs lead to it', async ({ page }) => {
  await page.goto('/services/back-and-neck-pain')
  await page.getByRole('navigation', { name: /breadcrumb/i }).getByRole('link', { name: 'Services' }).click()
  await expect(page).toHaveURL(/\/services$/)
  await expect(page.locator('h1')).toHaveCount(1)
  for (const name of ['Back and neck pain', 'Sports injuries', 'Recovery after surgery', 'Mobility for older adults']) {
    await expect(page.getByRole('main').getByRole('link', { name })).toBeVisible()
  }
  await expect(page.getByText('Draft service placeholder')).toHaveCount(0)
  await expect(page.getByRole('contentinfo').getByRole('link', { name: 'Services' })).toHaveAttribute('href', '/services')
  await page.getByRole('main').getByRole('link', { name: 'Sports injuries' }).click()
  await expect(page).toHaveURL(/\/services\/sports-injuries$/)
})

test('the services page fits a 320px screen', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 })
  await page.goto('/services')
  expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(0)
})
