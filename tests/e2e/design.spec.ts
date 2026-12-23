import { test, expect } from '@playwright/test'

test('the home page has a doctor portfolio section right after the intro band, with details and a link to the full profile', async ({ page }) => {
  await page.goto('/')
  const ids = await page.evaluate(() => Array.from(document.querySelectorAll('main > section[id]')).map((s) => s.id))
  expect(ids.slice(0, 3)).toEqual(['hero', 'band', 'portfolio'])
  const section = page.locator('#portfolio')
  await expect(section.getByRole('heading', { level: 2 })).toBeVisible()
  await expect(section.locator('[data-stat]')).not.toHaveCount(0)
  await expect(section.getByText(/registration/i).first()).toBeVisible()
  await expect(section.getByRole('link', { name: /full profile/i })).toHaveAttribute('href', '/about')
})

test('with one slide the hero is a simple banner, not a carousel', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('#hero')).toBeVisible()
  await expect(page.locator('#hero [aria-roledescription="carousel"], #hero[aria-roledescription="carousel"]')).toHaveCount(0)
  await expect(page.locator('#hero').getByRole('button', { name: /next slide/i })).toHaveCount(0)
  await expect(page.locator('h1')).toHaveCount(1)
})

test.describe('hero slider (fixture with three slides)', () => {
  test('is a labelled carousel with one h1, controls and dots', async ({ page }) => {
    await page.goto('/dev/hero-slider')
    await page.waitForLoadState('networkidle')
    const hero = page.locator('#hero')
    await expect(hero).toHaveAttribute('aria-roledescription', 'carousel')
    await expect(hero.locator('[aria-roledescription="slide"]')).toHaveCount(3)
    await expect(page.locator('h1')).toHaveCount(1)
    await expect(hero.getByRole('button', { name: /next slide/i })).toBeVisible()
    await expect(hero.getByRole('button', { name: /previous slide/i })).toBeVisible()
    await expect(hero.getByRole('button', { name: /go to slide/i })).toHaveCount(3)
  })

  test('next and previous move between slides and the dots follow', async ({ page }) => {
    await page.goto('/dev/hero-slider')
    await page.waitForLoadState('networkidle')
    const hero = page.locator('#hero')
    const dot = (n: number) => hero.getByRole('button', { name: new RegExp(`go to slide ${n}`, 'i') })
    await expect(dot(1)).toHaveAttribute('aria-current', 'true')
    await hero.getByRole('button', { name: /next slide/i }).click()
    await expect(dot(2)).toHaveAttribute('aria-current', 'true')
    await expect(hero.locator('[aria-roledescription="slide"]').nth(1)).toBeInViewport({ ratio: 0.6 })
    await hero.getByRole('button', { name: /next slide/i }).click()
    await expect(dot(3)).toHaveAttribute('aria-current', 'true')
    await expect(hero.getByRole('button', { name: /next slide/i })).toBeDisabled()
    await dot(1).click()
    await expect(dot(1)).toHaveAttribute('aria-current', 'true')
    await expect(hero.getByRole('button', { name: /previous slide/i })).toBeDisabled()
  })

  test('does not advance by itself', async ({ page }) => {
    await page.goto('/dev/hero-slider')
    await page.waitForLoadState('networkidle')
    await page.waitForTimeout(6500)
    await expect(page.locator('#hero').getByRole('button', { name: /go to slide 1/i })).toHaveAttribute('aria-current', 'true')
  })

  test('slides and controls are at least 44px and nothing scrolls sideways at 320px', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 700 })
    await page.goto('/dev/hero-slider')
    await page.waitForLoadState('networkidle')
    for (const name of [/next slide/i, /previous slide/i, /go to slide 1/i]) {
      const box = await page.locator('#hero').getByRole('button', { name }).boundingBox()
      expect(box!.width).toBeGreaterThanOrEqual(44)
      expect(box!.height).toBeGreaterThanOrEqual(44)
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(0)
  })

  test('moves instantly with reduced motion', async ({ browser }) => {
    const ctx = await browser.newContext({ reducedMotion: 'reduce' })
    const page = await ctx.newPage()
    await page.goto('http://localhost:3000/dev/hero-slider')
    await page.waitForLoadState('networkidle')
    await page.locator('#hero').getByRole('button', { name: /next slide/i }).click()
    await page.waitForTimeout(80)
    await expect(page.locator('#hero [aria-roledescription="slide"]').nth(1)).toBeInViewport({ ratio: 0.9 })
    await ctx.close()
  })

  test('without JavaScript the first slide shows and the others can be swiped to', async ({ browser }) => {
    const ctx = await browser.newContext({ javaScriptEnabled: false })
    const page = await ctx.newPage()
    await page.goto('http://localhost:3000/dev/hero-slider')
    await expect(page.locator('h1')).toBeVisible()
    await expect(page.locator('#hero [aria-roledescription="slide"]').first()).toBeInViewport()
    await expect(page.locator('#hero').getByRole('button')).toHaveCount(0)
    await ctx.close()
  })
})

test('the header and the quick-action bar use frosted glass with a solid fallback', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 780 })
  await page.goto('/')
  const blur = (sel: string) => page.locator(sel).first().evaluate((el) => {
    const s = getComputedStyle(el)
    return s.backdropFilter || (s as unknown as { webkitBackdropFilter?: string }).webkitBackdropFilter || 'none'
  })
  expect(await blur('header')).toContain('blur')
  expect(await blur('nav[aria-label="Quick actions"]')).toContain('blur')
})

test('cards use two-sided soft shadows (neumorphism)', async ({ page }) => {
  await page.goto('/')
  const shadow = await page.locator('#pain [aria-live="polite"]').evaluate((el) => getComputedStyle(el).boxShadow)
  // a raised neumorphic card has a dark shadow and a light one
  expect((shadow.match(/rgba?\(/g) ?? []).length).toBeGreaterThanOrEqual(2)
})

test('parallax: the hero image drifts on scroll when motion is on and stays put when it is off', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 })
  await page.goto('/')
  await expect(page.locator('html')).toHaveAttribute('data-scroll-fx', 'ready', { timeout: 10000 })
  const picture = page.locator('#hero [data-parallax]').first()
  const before = await picture.evaluate((el) => getComputedStyle(el).transform)
  await page.mouse.wheel(0, 500)
  await page.waitForTimeout(500)
  const after = await picture.evaluate((el) => getComputedStyle(el).transform)
  expect(after).not.toBe(before)
  await page.getByRole('button', { name: /motion/i }).click()
  await page.waitForTimeout(200)
  expect(await picture.evaluate((el) => (el as HTMLElement).style.transform)).toBe('')
})

test('the hero text is never hidden to animate it in', async ({ page }) => {
  await page.goto('/')
  expect(await page.locator('h1').evaluate((el) => getComputedStyle(el).opacity)).toBe('1')
})

test.describe('buttons look raised, and only look pressed while pressed', () => {
  const shadowOf = (loc: import('@playwright/test').Locator) => loc.evaluate((el) => getComputedStyle(el).boxShadow)

  test('every main button has an outer, raised shadow (never an inset one)', async ({ page }) => {
    await page.goto('/')
    const shadows = await page.locator('.btn').evaluateAll((els) => els.map((el) => getComputedStyle(el).boxShadow))
    expect(shadows.length).toBeGreaterThan(3)
    for (const s of shadows) {
      expect(s).not.toBe('none')
      expect(s).not.toContain('inset')
    }
  })

  test('a button lifts on hover and sinks in only while it is held down', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 })
    await page.goto('/')
    const btn = page.locator('#hero .btn').first()
    const rest = await shadowOf(btn)
    await btn.hover()
    await expect.poll(() => btn.evaluate((el) => getComputedStyle(el).transform)).not.toBe('none')
    await expect.poll(() => shadowOf(btn)).not.toBe(rest)
    expect(await shadowOf(btn)).not.toContain('inset')
    await page.mouse.down()
    await expect.poll(() => shadowOf(btn)).toContain('inset')
    await page.mouse.up()
  })

  test('selected tiles, chips and the open question stay raised, not pressed in', async ({ page }) => {
    await page.goto('/')
    const pain = page.locator('#pain')
    await pain.getByRole('button', { name: 'Knee', exact: true }).last().click()
    for (const loc of [
      pain.getByRole('button', { name: 'Knee', exact: true }).first(), // map spot
      pain.getByRole('button', { name: 'Knee', exact: true }).last(), // chip
    ]) {
      await expect(loc).toHaveAttribute('aria-pressed', 'true')
      expect(await shadowOf(loc)).not.toContain('inset')
    }
    const open = page.locator('#services [aria-expanded="true"]').first().locator('xpath=ancestor::div[contains(@class,"item")][1]')
    expect(await shadowOf(open)).not.toContain('inset')
  })

  test('form fields are the one place that stays sunken, like a well', async ({ page }) => {
    await page.goto('/contact')
    expect(await shadowOf(page.getByLabel('Your name'))).toContain('inset')
  })
})
