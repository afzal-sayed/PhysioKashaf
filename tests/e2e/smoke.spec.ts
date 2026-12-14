import { test, expect } from '@playwright/test'

test('home page returns 200 and has exactly one h1', async ({ page }) => {
  const response = await page.goto('/')
  expect(response?.status()).toBe(200)
  await expect(page.locator('h1')).toHaveCount(1)
})

test('admin shows the login screen', async ({ page }) => {
  await page.goto('/admin')
  await expect(page).toHaveURL(/\/admin\/(login|create-first-user)/)
  await expect(page.locator('input[type="email"], input[name="email"]').first()).toBeVisible()
})
