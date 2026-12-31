import { test, expect, type Page } from '@playwright/test'

const settle = (page: Page) => page.waitForLoadState('networkidle')
const css = (page: Page, sel: string, prop: string) =>
  page.locator(sel).first().evaluate((el, p) => getComputedStyle(el).getPropertyValue(p), prop)

test.describe('layered hero', () => {
  test('the giant word sits behind the person and is hidden from screen readers', async ({ page }) => {
    await page.goto('/')
    const word = page.locator('#hero [data-fx="hero-word"]')
    await expect(word).toHaveAttribute('aria-hidden', 'true')
    const inFront = await page.evaluate(() => {
      const z = (s: string) => Number(getComputedStyle(document.querySelector(s)!).zIndex)
      return z('#hero [data-fx="hero-person"]') > z('#hero [data-fx="hero-word"]')
    })
    expect(inFront).toBe(true)
  })

  test('word and person move at different speeds on scroll, and stop with the Motion button', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 })
    await page.goto('/')
    await settle(page)
    await page.evaluate(() => window.scrollTo({ top: 400, behavior: 'instant' }))
    await expect.poll(() => css(page, '#hero [data-fx="hero-word"]', 'translate')).not.toMatch(/^(none|0px)$/)
    expect(await css(page, '#hero [data-fx="hero-word"]', 'translate')).not.toBe(await css(page, '#hero [data-fx="hero-person"]', 'translate'))
    await page.getByRole('button', { name: /^motion/i }).click()
    await expect.poll(() => css(page, '#hero [data-fx="hero-word"]', 'translate')).toBe('none')
  })
})

test.describe('drag to move', () => {
  test('the slider changes the angle, the reading and the everyday examples', async ({ page }) => {
    await page.goto('/')
    await settle(page)
    const move = page.locator('#move')
    const slider = move.getByRole('slider')
    await slider.focus()
    await page.keyboard.press('End')
    await expect(slider).toHaveAttribute('aria-valuetext', /180 degrees/)
    await expect(move.locator('[data-reading]')).toHaveText('180°')
    await page.keyboard.press('Home')
    await expect(move.locator('[data-reading]')).toHaveText('0°')
    await expect(move.locator('[data-reached="true"]')).toHaveCount(0)
  })

  test('dragging the handle moves the arm', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 })
    await page.goto('/')
    await settle(page)
    const handle = page.locator('#move [data-handle]')
    await handle.scrollIntoViewIfNeeded()
    await page.waitForTimeout(900)
    const before = await page.locator('#move [data-reading]').textContent()
    const b = (await handle.boundingBox())!
    expect(b.width).toBeGreaterThanOrEqual(44)
    await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2)
    await page.mouse.down()
    await page.mouse.move(b.x + b.width / 2 + 60, b.y - 160, { steps: 8 })
    await page.mouse.up()
    await expect(page.locator('#move [data-reading]')).not.toHaveText(before!)
  })

  test('a finger dragging the handle moves the arm and never scrolls the page', async ({ browser, browserName }) => {
    test.skip(browserName === 'webkit', 'Real touch input needs Chromium')
    const ctx = await browser.newContext({ viewport: { width: 360, height: 640 }, hasTouch: true, isMobile: true })
    const page = await ctx.newPage()
    await page.goto('/')
    await settle(page)
    const handle = page.locator('#move [data-handle]')
    await handle.evaluate((e) => e.scrollIntoView({ block: 'center', behavior: 'instant' }))
    await page.waitForTimeout(900)
    const b = (await handle.boundingBox())!
    const [x, y] = [b.x + b.width / 2, b.y + b.height / 2]
    const before = await page.evaluate(() => scrollY)
    const cdp = await ctx.newCDPSession(page)
    const touch = (type: 'touchStart' | 'touchMove' | 'touchEnd', touchPoints: { x: number; y: number }[]) =>
      cdp.send('Input.dispatchTouchEvent', { type, touchPoints })
    await touch('touchStart', [{ x, y }])
    for (let i = 1; i <= 12; i++) await touch('touchMove', [{ x: x + i, y: y - i * 9 }])
    await touch('touchEnd', [])
    await expect.poll(async () => parseInt((await page.locator('#move [data-reading]').textContent())!)).toBeGreaterThan(100)
    expect(await page.evaluate(() => scrollY)).toBe(before)
    await ctx.close()
  })

  test('nothing invisible covers a button: every control on the main pages can really be clicked', async ({ page }) => {
    test.setTimeout(150_000)
    for (const [path, width] of ['/', '/about', '/blog', '/contact', '/media', '/services/sports-injuries'].flatMap((p) => [[p, 390], [p, 1280]] as [string, number][])) {
      await page.setViewportSize({ width, height: 800 })
      await page.goto(path)
      await settle(page)
      const covered = await page.evaluate(async () => {
        const bad: string[] = []
        for (const el of document.querySelectorAll<HTMLElement>('main button, main a, main input:not([type=hidden]), footer a, header a, header button')) {
          if (!el.checkVisibility({ visibilityProperty: true }) || el.closest('[inert]')) continue
          window.scrollTo({ top: el.getBoundingClientRect().top + scrollY - innerHeight / 2, behavior: 'instant' })
          await new Promise((r) => setTimeout(r, 30))
          const r = el.getBoundingClientRect()
          const x = r.left + r.width / 2
          if (r.width === 0 || x > innerWidth || x < 0) continue
          const hit = document.elementFromPoint(x, r.top + r.height / 2)
          if (!hit || !(el.contains(hit) || hit.closest('label')?.contains(el))) bad.push(`${el.tagName} ${el.textContent || el.id} under ${hit?.tagName}.${hit?.className}`)
        }
        return bad
      })
      expect(covered, `${path} at ${width}`).toEqual([])
    }
  })

  test('each joint has its own range, and it says it is not a measurement', async ({ page }) => {
    await page.goto('/')
    await settle(page)
    const move = page.locator('#move')
    await move.getByRole('button', { name: 'Knee' }).click()
    await expect(move.getByRole('slider')).toHaveAttribute('max', '135')
    await expect(move.getByText(/not a measurement/i)).toBeVisible()
  })
})

test('the condition strip is one readable list and stops with the Motion button', async ({ page }) => {
  await page.goto('/')
  const strip = page.locator('[data-marquee]')
  await expect(strip.locator('ul:not([aria-hidden="true"])')).toHaveCount(1)
  expect(await css(page, '[data-marquee] ul', 'animation-name')).not.toBe('none')
  await page.getByRole('button', { name: /^motion/i }).click()
  await expect.poll(() => css(page, '[data-marquee] ul', 'animation-name')).toBe('none')
})

test('the statement lights up while scrolling but is one normal sentence to read', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 })
  await page.goto('/')
  await expect(page.locator('#band p').first()).toContainText('Getting you back to the movements your day depends on')
  const last = page.locator('#band [data-fx="lit"]').last()
  const dim = Number(await last.evaluate((e) => getComputedStyle(e).opacity))
  expect(dim).toBeLessThan(0.5)
  await page.evaluate(() => {
    const r = document.querySelector('#band p')!.getBoundingClientRect()
    window.scrollTo({ top: scrollY + r.top - 120, behavior: 'instant' })
  })
  await expect.poll(async () => Number(await last.evaluate((e) => getComputedStyle(e).opacity))).toBeGreaterThan(0.95)
})

test('body map: choosing a joint zooms the figure towards it', async ({ page }) => {
  await page.goto('/')
  await settle(page)
  const zoom = page.locator('#pain [data-zoom]')
  await page.locator('#pain').getByRole('button', { name: 'Knee', exact: true }).last().click()
  await expect(zoom).toHaveAttribute('data-zoom', 'in')
  await page.locator('#pain').getByRole('button', { name: /whole body/i }).click()
  await expect(zoom).toHaveAttribute('data-zoom', 'out')
})

test('services: rows link to their own page, and hovering shows a photo by the cursor', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 })
  await page.goto('/')
  await settle(page)
  const services = page.locator('#services')
  await expect(services.getByRole('link', { name: /full details.*back and neck pain/i })).toHaveAttribute('href', '/services/back-and-neck-pain')
  await services.getByRole('button', { name: 'Sports injuries' }).scrollIntoViewIfNeeded()
  await page.waitForTimeout(900)
  await services.getByRole('button', { name: 'Sports injuries' }).hover()
  await page.mouse.move(500, 400, { steps: 2 })
  await services.getByRole('button', { name: 'Sports injuries' }).hover()
  await expect(page.locator('[data-cursor-preview]')).toHaveAttribute('data-show', 'photo')
})

test.describe('first visit', () => {
  test('pins on desktop while the steps play, and is a plain list without motion', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 })
    await page.goto('/')
    const h = () => page.locator('#visit').evaluate((e) => e.getBoundingClientRect().height)
    expect(await h()).toBeGreaterThan(1600)
    await page.getByRole('button', { name: /^motion/i }).click()
    await expect.poll(h).toBeLessThan(1200)
    await expect(page.locator('#visit li')).toHaveCount(3)
  })
})

test('videos: the cursor turns into a Play badge', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 })
  await page.goto('/')
  await settle(page)
  const video = page.locator('#watch').getByRole('button', { name: /play/i }).first()
  await video.scrollIntoViewIfNeeded()
  await page.waitForTimeout(900)
  await video.hover()
  await expect(page.locator('[data-cursor-preview]')).toHaveAttribute('data-show', 'label')
  await expect(page.locator('[data-cursor-preview]')).toHaveText('Play')
})

test('enquiry form: the arc follows how much is filled in', async ({ page }) => {
  await page.goto('/')
  await settle(page)
  const form = page.locator('#book form')
  await expect(form.locator('[data-progress]')).toHaveAttribute('data-progress', '0')
  await form.getByLabel('Your name').fill('Test Person')
  await form.getByLabel('Mobile number').fill('9876543210')
  await expect(form.locator('[data-progress]')).toHaveAttribute('data-progress', '2')
})

test.describe('reduced motion', () => {
  test.use({ reducedMotion: 'reduce' })
  test('nothing is dimmed, pinned or drifting', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 })
    await page.goto('/')
    const o = await page.locator('[data-fx="lit"], #visit li').evaluateAll((els) => els.map((e) => getComputedStyle(e).opacity))
    expect(o.every((v) => v === '1')).toBe(true)
    expect(await css(page, '#hero [data-fx="hero-word"]', 'animation-name')).toBe('none')
  })
})

test('phones: no pale strip under the footer', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')
  const gap = await page.evaluate(() => document.documentElement.scrollHeight - (document.querySelector('footer')!.getBoundingClientRect().bottom + scrollY))
  expect(Math.abs(gap)).toBeLessThanOrEqual(1)
})

test('the brand word is never covered by the person, at any screen size', async ({ page }) => {
  for (const [width, height] of [[320, 640], [390, 844], [430, 932], [820, 1180], [1024, 768], [1280, 800], [1440, 900], [1920, 1080]]) {
    await page.setViewportSize({ width, height })
    await page.goto('/')
    const r = await page.evaluate(() => {
      const range = document.createRange()
      range.selectNodeContents(document.querySelector('#hero [data-fx="hero-word"]')!)
      const w = range.getBoundingClientRect()
      const p = document.querySelector('#hero [data-fx="hero-person"]')!.getBoundingClientRect()
      const size = parseFloat(getComputedStyle(document.querySelector('#hero [data-fx="hero-word"] span')!).fontSize)
      // Where the cut-out is not transparent, and where the letters end (without the line's empty space).
      return { left: w.left, right: w.right, letters: w.top + size * 1.02, share: w.width / innerWidth, person: { left: p.left + p.width * 0.17, top: p.top + p.height * 0.04 } }
    })
    const label = `${width}x${height}`
    expect(r.left, label).toBeGreaterThanOrEqual(0)
    expect(r.right, label).toBeLessThanOrEqual(width)
    expect(r.share, `${label}: still a big brand moment`).toBeGreaterThan(0.55)
    expect(r.right <= r.person.left || r.letters <= r.person.top, `${label}: ${JSON.stringify(r)}`).toBe(true)
  }
})

test('the brand word changes colour on scroll, and stays white when motion is off', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 })
  await page.goto('/')
  const tint = () => page.locator('#hero [data-fx="hero-tint"]').evaluate((e) => Number(getComputedStyle(e).opacity))
  expect(await tint()).toBe(0)
  await page.evaluate(() => window.scrollTo({ top: 260, behavior: 'instant' }))
  await expect.poll(tint).toBeGreaterThan(0.5)
  await page.getByRole('button', { name: /^motion/i }).click()
  await expect.poll(tint).toBe(0)
})
