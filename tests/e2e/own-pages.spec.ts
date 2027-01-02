import { test, expect } from '@playwright/test'

test('a page made in the admin shows its parts in order, and is in the sitemap', async ({ page, request }) => {
  expect((await page.goto('/placeholder-page'))?.status()).toBe(200)
  await expect(page.getByRole('heading', { level: 1, name: 'Placeholder page' })).toBeVisible()
  const main = page.getByRole('main')
  const tops = await Promise.all(
    [main.getByText('Placeholder paragraph one.'), main.getByText('Placeholder caption.'), main.getByRole('heading', { name: 'Placeholder videos' }), main.getByRole('link', { name: 'Book an assessment' }).last()].map(
      async (part) => (await part.boundingBox())!.y,
    ),
  )
  expect(tops).toEqual([...tops].sort((a, b) => a - b))
  await expect(main.getByRole('button', { name: /play video/i })).toHaveCount(2)
  expect(await (await request.get('/sitemap.xml')).text()).toContain('/placeholder-page')
})

test('an address that is no page is still a 404 in the site’s own look', async ({ page }) => {
  expect((await page.goto('/home-visits-not-made'))?.status()).toBe(404)
  await expect(page.getByRole('heading', { name: 'Page not found' })).toBeVisible()
})

test('Instagram and YouTube load nothing until play is pressed, then play on the page', async ({ page }) => {
  const outside: string[] = []
  await page.route(/instagram\.com|youtube/, (route) => {
    outside.push(route.request().url())
    return route.fulfill({ contentType: 'text/html', body: '<h1>Player</h1>' })
  })
  await page.goto('/dev/details')
  await page.waitForLoadState('networkidle')
  expect(outside).toEqual([])
  const social = page.getByRole('region', { name: 'Follow us' })
  await expect(social.getByRole('link', { name: 'Instagram' })).toHaveAttribute('href', 'https://www.instagram.com/example/')
  await expect(social.getByRole('link', { name: /all posts/i })).toHaveAttribute('href', '/social')
  await page.getByRole('button', { name: /instagram reel/i }).click()
  await expect(page.frameLocator('iframe[title*="Instagram"]').getByRole('heading', { name: 'Player' })).toBeVisible()
  await page.getByRole('button', { name: /youtube short/i }).click()
  await expect(page.frameLocator('iframe[title*="YouTube"]').getByRole('heading', { name: 'Player' })).toBeVisible()
  expect(outside).toContain('https://www.instagram.com/reel/AbC_-12345/embed/')
  expect(outside).toContain('https://www.youtube-nocookie.com/embed/abc12345?autoplay=1&rel=0')
})

test('with nothing to follow yet, the home page has no such section and the page says so', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('region', { name: 'Follow us' })).toHaveCount(0)
  expect((await page.goto('/social'))?.status()).toBe(200)
  await expect(page.getByText('Posts will appear here.')).toBeVisible()
})

test('the same links are in the header, the phone menu and the footer', async ({ page }) => {
  await page.goto('/')
  const links = ['Services', 'About', 'Blog', 'Videos', 'Contact']
  await expect(page.getByRole('navigation', { name: 'Main' }).getByRole('link')).toHaveText(links)
  await expect(page.getByRole('navigation', { name: 'Footer' }).getByRole('link')).toHaveText([...links, 'Reviews', 'Privacy', 'Terms'])
  await expect(page.getByRole('navigation', { name: 'Social media' })).toHaveCount(0)
  await page.setViewportSize({ width: 360, height: 740 })
  await page.getByRole('button', { name: 'Menu' }).click()
  await expect(page.getByRole('navigation', { name: 'Site menu' }).locator('li')).toHaveText(links)
})
