import { test, expect, type Page } from '@playwright/test'

/** Everything the browser refuses because of the content policy, from before the page starts. */
async function watchPolicy(page: Page) {
  const refused: string[] = []
  await page.exposeFunction('reportRefused', (what: string) => refused.push(what))
  await page.addInitScript(() =>
    document.addEventListener('securitypolicyviolation', (e) =>
      (window as unknown as { reportRefused: (s: string) => void }).reportRefused(`${e.effectiveDirective} ${e.blockedURI}`),
    ),
  )
  return refused
}

test('pages, the admin and the API send the security headers', async ({ request }) => {
  for (const path of ['/', '/contact', '/no-such-page', '/admin/login', '/api/enquiries']) {
    const h = (await request.get(path)).headers()
    expect(h['x-content-type-options'], path).toBe('nosniff')
    expect(h['x-frame-options'], path).toBe('SAMEORIGIN')
    expect(h['referrer-policy'], path).toBe('strict-origin-when-cross-origin')
    expect(h['permissions-policy'], path).toContain('camera=()')
    expect(h['x-powered-by'], path).toBeUndefined()
    const policy = h['content-security-policy']
    for (const rule of ["default-src 'self'", "object-src 'none'", "base-uri 'self'", "form-action 'self'", "frame-ancestors 'self'"]) {
      expect(policy, path).toContain(rule)
    }
  }
})

test('the policy refuses nothing the site and the admin login need', async ({ page }) => {
  const refused = await watchPolicy(page)
  for (const path of ['/', '/about', '/contact', '/media', '/blog/placeholder-first-post', '/admin/login']) {
    await page.goto(path)
    await page.waitForLoadState('networkidle')
  }
  expect(refused).toEqual([])
})

test('the policy lets a video play and refuses a script from another site', async ({ page }) => {
  const refused = await watchPolicy(page)
  await page.route('https://example.com/**', (route) => route.fulfill({ contentType: 'text/html', body: '<h1>Video</h1>' }))
  await page.goto('/media')
  await page.waitForLoadState('networkidle')
  await page.getByRole('button', { name: /play video/i }).first().click()
  await expect(page.frameLocator('iframe').getByRole('heading', { name: 'Video' })).toBeVisible()
  expect(refused).toEqual([])

  await page.evaluate(() => {
    const s = document.createElement('script')
    s.src = 'https://example.com/bad.js'
    document.head.append(s)
  })
  await expect.poll(() => refused.join()).toContain('example.com/bad.js')
})
