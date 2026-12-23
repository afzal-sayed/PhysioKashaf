import { test, expect } from '@playwright/test'

const areas = ['Neck', 'Shoulder', 'Upper back', 'Elbow', 'Wrist', 'Lower back', 'Hip', 'Knee', 'Ankle']
const joints: [string, number][] = [
  ['Neck', 50], ['Shoulder', 180], ['Elbow', 145], ['Wrist', 70], ['Back', 90], ['Hip', 120], ['Knee', 135], ['Ankle', 50],
]

test('the body map covers every main area, on the figure and as a button', async ({ page }) => {
  await page.goto('/')
  await page.waitForLoadState('networkidle')
  const pain = page.locator('#pain')
  for (const name of areas) {
    const buttons = pain.getByRole('button', { name, exact: true })
    await expect(buttons, name).toHaveCount(2)
    await buttons.last().click()
    await expect(pain.locator('[aria-live] h3')).toHaveText(name)
    await expect(pain.locator('[aria-live] li')).toHaveCount(3)
  }
})

test('spots on the figure never overlap, even at 320px', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 })
  await page.goto('/')
  const boxes = await page.locator('#pain [data-zoom] button').evaluateAll((els) => els.map((e) => e.getBoundingClientRect().toJSON()))
  expect(boxes).toHaveLength(areas.length)
  for (const a of boxes) for (const b of boxes) {
    if (a === b) continue
    expect(Math.hypot(a.x - b.x, a.y - b.y)).toBeGreaterThanOrEqual(a.width - 0.5)
  }
})

test('range of motion covers every main joint, each with its own limit and examples', async ({ page }) => {
  await page.goto('/')
  await page.waitForLoadState('networkidle')
  const move = page.locator('#move')
  for (const [name, max] of joints) {
    await move.getByRole('button', { name, exact: true }).click()
    const slider = move.getByRole('slider', { name: new RegExp(name, 'i') })
    await expect(slider, name).toHaveAttribute('max', String(max))
    await slider.press('End')
    await expect(move.locator('[data-reading]')).toHaveText(`${max}°`)
    await expect(move.locator('[data-reached="true"]')).toHaveCount(3)
  }
})

test('dragging works for a joint that starts sideways and is zoomed in', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto('/')
  await page.waitForLoadState('networkidle')
  await page.locator('#move').getByRole('button', { name: 'Wrist', exact: true }).click()
  const handle = page.locator('#move [data-handle]')
  await handle.scrollIntoViewIfNeeded()
  await page.waitForTimeout(1200)
  const b = (await handle.boundingBox())!
  expect(b.width).toBeGreaterThanOrEqual(44)
  await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2)
  await page.mouse.down()
  await page.mouse.move(b.x + b.width / 2 - 30, b.y - 260, { steps: 6 })
  await page.mouse.up()
  // The number can appear a moment after the mouse is released.
  await expect.poll(async () => parseInt((await page.locator('#move [data-reading]').textContent())!)).toBeGreaterThan(45)
})

test.describe('phone', () => {
  test.use({ viewport: { width: 390, height: 844 } })

  test('the menu opens, reaches every page and closes again', async ({ page }) => {
    await page.goto('/')
    await page.waitForLoadState('networkidle')
    const open = page.getByRole('button', { name: 'Menu' })
    expect((await open.boundingBox())!.width).toBeGreaterThanOrEqual(44)
    await open.click()
    const menu = page.getByRole('navigation', { name: 'Site menu' })
    for (const name of ['Services', 'About', 'Blog', 'Videos', 'Contact']) await expect(menu.getByRole('link', { name })).toBeVisible()
    await page.keyboard.press('Escape')
    await expect(menu).toBeHidden()
    await open.click()
    await menu.getByRole('link', { name: 'Blog' }).click()
    await expect(page).toHaveURL(/\/blog$/)
    await expect(menu).toBeHidden()
  })

  test('choosing a spot brings its answer into view', async ({ page }) => {
    await page.goto('/')
    await page.waitForLoadState('networkidle')
    await page.locator('#pain [data-zoom]').evaluate((e) => window.scrollTo({ top: e.getBoundingClientRect().top + scrollY - 80, behavior: 'instant' }))
    await page.locator('#pain [data-zoom]').getByRole('button', { name: 'Elbow' }).click()
    await expect(page.locator('#pain [aria-live] h3')).toBeInViewport()
    await expect(page.locator('#pain').getByRole('button', { name: 'Elbow', exact: true }).last()).toBeInViewport({ ratio: 1 })
  })

  test('the angle stays on screen while you drag', async ({ page }) => {
    await page.goto('/')
    await page.locator('#move [data-handle]').evaluate((e) => window.scrollTo({ top: e.getBoundingClientRect().top + scrollY - 400, behavior: 'instant' }))
    await expect(page.locator('#move [data-reading]')).toBeInViewport({ ratio: 1 })
  })
})

test('the phone menu is a desktop no-show, and links work without JavaScript', async ({ browser }) => {
  const ctx = await browser.newContext({ javaScriptEnabled: false, reducedMotion: 'reduce', viewport: { width: 390, height: 844 } })
  const page = await ctx.newPage()
  await page.goto('/about')
  await page.getByRole('button', { name: 'Menu' }).click()
  await page.getByRole('navigation', { name: 'Site menu' }).getByRole('link', { name: 'Contact' }).click()
  await expect(page).toHaveURL(/\/contact$/)
  await page.setViewportSize({ width: 1280, height: 800 })
  await expect(page.getByRole('button', { name: 'Menu' })).toBeHidden()
  await ctx.close()
})

test('a service page points to the other services', async ({ page }) => {
  await page.goto('/services/back-and-neck-pain')
  const more = page.getByRole('region', { name: /other ways/i })
  await expect(more.getByRole('link', { name: /sports injuries/i })).toHaveAttribute('href', '/services/sports-injuries')
  await expect(more.getByRole('link', { name: /back and neck pain/i })).toHaveCount(0)
})
