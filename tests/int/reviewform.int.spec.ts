import { getPayload, type Payload, type TypedUser } from 'payload'
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest'

vi.mock('next/cache.js', () => ({ unstable_cache: (fn: unknown) => fn, revalidateTag: vi.fn() }))

import { getReviews, getSocialPosts } from '@/lib/content'
import { dashboardFacts } from '@/lib/dashboard'
import { processReview } from '@/lib/review'
import config from '@/payload.config'

let payload: Payload
const uid = `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 5)}`
const ip = () => `10.${Math.random()}`
const good = (over = {}) => ({ name: `Form P. ${uid}`, text: `Invented review ${uid} from a test.`, consent: 'on', ...over })
const stored = async () => (await payload.find({ collection: 'reviews', where: { name: { contains: uid } }, draft: true, pagination: false })).docs

beforeAll(async () => {
  payload = await getPayload({ config: await config })
})
afterAll(async () => {
  await payload.delete({ collection: 'reviews', where: { name: { contains: uid } } })
  await payload.delete({ collection: 'social-posts', where: { title: { contains: uid } } })
})

describe('a review sent from the website', () => {
  it('waits for approval, with the consent recorded, and is not public', async () => {
    expect(await processReview(payload, good(), { ip: ip() })).toEqual({ ok: true })
    const [doc] = await stored()
    expect(doc).toMatchObject({ _status: 'draft', source: 'website', consent: true })
    expect(doc.consentNote).toMatch(/website/i)
    expect((await getReviews()).some((r) => r.name.includes(uid))).toBe(false)
  })

  it('appears once the owner publishes it, without the private fields', async () => {
    const [doc] = await stored()
    await payload.update({ collection: 'reviews', id: doc.id, data: { _status: 'published' } })
    const shown = (await getReviews()).find((r) => r.id === doc.id)!
    expect(shown.text).toContain(uid)
    for (const field of ['consent', 'consentNote', 'source']) expect(shown).not.toHaveProperty(field)
  })

  it('is refused without consent, a name or enough words, and gives back what was typed', async () => {
    const before = (await stored()).length
    for (const [over, field] of [[{ consent: undefined }, 'consent'], [{ name: ' ' }, 'name'], [{ text: 'short' }, 'text'], [{ text: 'x'.repeat(601) }, 'text']] as const) {
      const r = await processReview(payload, good(over), { ip: ip() })
      expect(r.ok, field).toBe(false)
      if (!r.ok) {
        expect(Object.keys(r.errors)).toEqual([field])
        expect(r.values.text).toBe((over as { text?: string }).text ?? good().text)
      }
    }
    expect((await stored()).length).toBe(before)
  })

  it('looks accepted but stores nothing when the hidden field is filled', async () => {
    const before = (await stored()).length
    expect(await processReview(payload, good({ website: 'spam' }), { ip: ip() })).toEqual({ ok: true })
    expect((await stored()).length).toBe(before)
  })

  it('keeps one copy of a double submit, ignores an unknown service, and stops the fourth in an hour', async () => {
    const from = ip()
    const text = `Once only ${uid}, please.`
    await processReview(payload, good({ text, service: '999999' }), { ip: from })
    await processReview(payload, good({ text, service: '999999' }), { ip: from })
    expect((await stored()).filter((d) => d.text === text)).toHaveLength(1)
    await processReview(payload, good({ text: `Third ${uid} review text` }), { ip: from })
    const fourth = await processReview(payload, good({ text: `Fourth ${uid} review text` }), { ip: from })
    expect(fourth.ok).toBe(false)
    if (!fourth.ok) expect(fourth.errors.form).toMatch(/too many/i)
  })

  it('cannot be written past the form, and is counted for the owner only', async () => {
    await expect(payload.create({ collection: 'reviews', data: { name: 'x', text: 'y', order: 1 }, overrideAccess: false, user: null })).rejects.toThrow()
    const as = (role: string) => ({ id: 1, role, collection: 'users' }) as unknown as TypedUser
    expect((await dashboardFacts(payload, as('owner'))).reviews).toBeGreaterThan(0)
    expect((await dashboardFacts(payload, as('receptionist'))).reviews).toBeNull()
  })
})

describe('social posts', () => {
  const post = (url: string, over = {}) => payload.create({ collection: 'social-posts', data: { title: `Post ${uid}`, url, postedAt: '2027-01-01T12:00:00.000Z', _status: 'published', ...over } })

  it.each(['https://www.instagram.com/clinic/', 'https://example.com/video', 'http://youtu.be/abc12345', 'https://www.youtube.com/@clinic'])('refuses %s', async (url) => {
    await expect(post(url)).rejects.toThrow()
  })

  it('lists published posts, newest first', async () => {
    await post('https://www.instagram.com/reel/AbC_-12345/', { title: `Old ${uid}` })
    await post('https://www.youtube.com/shorts/abc12345', { title: `New ${uid}`, postedAt: '2027-01-02T12:00:00.000Z' })
    await post('https://youtu.be/abc12345', { title: `Draft ${uid}`, _status: 'draft' })
    expect((await getSocialPosts()).filter((p) => p.title.includes(uid)).map((p) => p.title)).toEqual([`New ${uid}`, `Old ${uid}`])
  })
})
