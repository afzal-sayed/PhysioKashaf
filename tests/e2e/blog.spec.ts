import { test, expect } from '@playwright/test'

test('a category page lists its articles and marks the category', async ({ page }) => {
  await page.goto('/blog')
  const filter = page.getByRole('navigation', { name: 'Article categories' })
  await expect(filter.getByRole('link', { name: 'All' })).toHaveAttribute('aria-current', 'page')
  await filter.getByRole('link', { name: 'Exercises at home' }).click()
  await expect(page).toHaveURL(/\/blog\/category\/exercises-at-home$/)
  await expect(page.getByRole('heading', { level: 1, name: 'Exercises at home' })).toBeVisible()
  await expect(filter.getByRole('link', { name: 'Exercises at home' })).toHaveAttribute('aria-current', 'page')
  await expect(page.getByRole('link', { name: /placeholder first post/i })).toBeVisible()
  await expect(page.getByText(/placeholder draft post/i)).toHaveCount(0)
})

test('an unknown category is not found, and a real one is in the sitemap', async ({ page, request }) => {
  expect((await page.goto('/blog/category/nothing-here'))?.status()).toBe(404)
  expect(await (await request.get('/sitemap.xml')).text()).toContain('/blog/category/exercises-at-home')
})

test('an article and its service link to each other, and to related articles', async ({ page }) => {
  await page.goto('/blog/placeholder-first-post')
  await expect(page.getByRole('region', { name: 'Related articles' }).getByRole('link')).toHaveAttribute('href', '/blog/placeholder-second-post')
  await page.getByRole('region', { name: 'How we treat this' }).getByRole('link').click()
  await expect(page).toHaveURL(/\/services\/back-and-neck-pain$/)
  await expect(page.getByRole('region', { name: 'Articles about this' }).getByRole('link', { name: /stiff neck/i })).toBeVisible()
})
