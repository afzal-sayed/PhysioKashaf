import { test, expect, type Page } from '@playwright/test'

/** How far the footer's Book button has moved towards a cursor near its right edge. */
async function lean(page: Page) {
  const button = page.getByRole('contentinfo').getByRole('link', { name: 'Book a visit' })
  await button.scrollIntoViewIfNeeded()
  await page.mouse.move(2, 2)
  await page.waitForTimeout(300)
  const r = (await button.boundingBox())!
  await page.mouse.move(r.x + r.width / 2, r.y + r.height / 2)
  await page.mouse.move(r.x + r.width * 0.85, r.y + r.height / 2, { steps: 4 })
  await page.waitForTimeout(300)
  return (await button.boundingBox())!.x - r.x
}

test('buttons follow the mouse, and stop when motion is off', async ({ page }) => {
  await page.goto('/contact')
  await page.waitForLoadState('networkidle')
  expect(await lean(page)).toBeGreaterThan(4)
  await page.getByRole('button', { name: /motion/i }).click()
  expect(Math.abs(await lean(page))).toBeLessThan(1)
})

test('buttons follow a mouse that arrives after the page has loaded as a touch screen', async ({ page, browserName }) => {
  test.skip(browserName === 'webkit', 'Switching touch on and off needs Chromium')
  const cdp = await page.context().newCDPSession(page)
  await cdp.send('Emulation.setTouchEmulationEnabled', { enabled: true })
  await cdp.send('Emulation.setEmitTouchEventsForMouse', { enabled: true, configuration: 'mobile' })
  await page.goto('/contact')
  await page.waitForLoadState('networkidle')
  expect(await page.evaluate(() => matchMedia('(pointer: fine)').matches)).toBe(false)
  await cdp.send('Emulation.setEmitTouchEventsForMouse', { enabled: false })
  await cdp.send('Emulation.setTouchEmulationEnabled', { enabled: false })
  expect(await page.evaluate(() => matchMedia('(pointer: fine)').matches)).toBe(true)
  expect(await lean(page)).toBeGreaterThan(4)
})
