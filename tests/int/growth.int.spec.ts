import { getPayload, type Payload, type TypedUser } from 'payload'
import { beforeAll, describe, expect, it, vi } from 'vitest'

vi.mock('next/cache.js', () => ({ unstable_cache: (fn: unknown) => fn, revalidateTag: vi.fn() }))

import { Enquiries } from '@/collections/Enquiries'
import { getCategories, getReviews } from '@/lib/content'
import { enquiriesCsv } from '@/lib/csv'
import { dashboardFacts } from '@/lib/dashboard'
import { relatedPosts } from '@/lib/related'
import { countVisit, isVisitor } from '@/lib/visits'
import config from '@/payload.config'
import type { Enquiry, Post } from '@/payload-types'

let payload: Payload
const uid = `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 5)}`
const as = (role: 'owner' | 'receptionist' | 'editor') => ({ id: 1, role, collection: 'users' }) as unknown as TypedUser
const anon = { overrideAccess: false as const, user: null }

beforeAll(async () => {
  payload = await getPayload({ config: await config })
})

describe('reviews', () => {
  const review = (over = {}) => ({ name: `Test P. ${uid}`, text: 'Invented review for a test.', order: 1, ...over })

  it('cannot be published without consent, but can wait as a draft', async () => {
    await expect(payload.create({ collection: 'reviews', data: review({ _status: 'published' }) as never })).rejects.toThrow(/consent/i)
    const draft = await payload.create({ collection: 'reviews', data: review({ _status: 'draft' }) as never, draft: true })
    await expect(payload.update({ collection: 'reviews', id: draft.id, data: { _status: 'published' } })).rejects.toThrow(/consent/i)
  })

  it('shows visitors the review and never how consent was given', async () => {
    const doc = await payload.create({ collection: 'reviews', data: review({ consent: true, consentNote: 'Signed form, private', _status: 'published' }) })
    const seen = await payload.findByID({ collection: 'reviews', id: doc.id, ...anon })
    expect(seen.text).toMatch(/Invented/)
    expect(seen).not.toHaveProperty('consentNote')
    expect(seen).not.toHaveProperty('consent')
    const listed = (await getReviews()).filter((r) => r.name.includes(uid))
    expect(listed.map((r) => r.id)).toEqual([doc.id])
  })

  it('is out of reach for a receptionist', async () => {
    await expect(payload.create({ collection: 'reviews', data: review(), overrideAccess: false, user: as('receptionist') } as never)).rejects.toThrow()
  })
})

describe('blog categories', () => {
  it('are listed only when a published article uses them', async () => {
    const used = await payload.create({ collection: 'categories', data: { title: `Used ${uid}`, slug: `used-${uid}`, order: 1 } })
    const idle = await payload.create({ collection: 'categories', data: { title: `Idle ${uid}`, slug: `idle-${uid}`, order: 2 } })
    const post = { title: 'T', excerpt: 'E', author: 'A' }
    await payload.create({ collection: 'posts', data: { ...post, slug: `cat-${uid}`, category: used.id, _status: 'published' } })
    await payload.create({ collection: 'posts', data: { ...post, slug: `cat-draft-${uid}`, category: idle.id, _status: 'draft' } })
    const slugs = (await getCategories()).map((c) => c.slug)
    expect(slugs).toContain(`used-${uid}`)
    expect(slugs).not.toContain(`idle-${uid}`)
  })

  it('only the owner changes them', async () => {
    const data = { title: `X ${uid}`, slug: `x-${uid}`, order: 1 }
    await expect(payload.create({ collection: 'categories', data, overrideAccess: false, user: as('editor') })).rejects.toThrow()
    await expect(payload.create({ collection: 'categories', data, ...anon })).rejects.toThrow()
  })

  it('related articles share the category first, then the service, and never repeat the article itself', () => {
    const p = (id: number, category: number | null, service: number | null = null) => ({ id, category, service }) as unknown as Post
    const all = [p(1, 7, 3), p(2, null), p(3, 9, 3), p(4, 7), p(5, 7), p(6, 7)]
    expect(relatedPosts(all[0], all).map((x) => x.id)).toEqual([4, 5, 6])
    expect(relatedPosts(all[2], all).map((x) => x.id)).toEqual([1])
    expect(relatedPosts(all[1], all)).toEqual([])
  })
})

describe('visitor statistics', () => {
  const views = async (path: string, day: string) =>
    (await payload.find({ collection: 'page-views', where: { and: [{ path: { equals: path } }, { day: { equals: day } }] } })).docs

  it('adds up visits at the same moment in one row per page and day, by the day in India', async () => {
    const at = new Date(Date.UTC(2031, 0, 1 + Math.floor(Math.random() * 3000), 19, 0)) // after midnight in India
    const day = new Date(at.getTime() + 5.5 * 3600_000).toISOString().slice(0, 10)
    await Promise.all(Array.from({ length: 12 }, () => countVisit(payload, '/about', at)))
    const rows = await views('/about', day)
    expect(rows).toHaveLength(1)
    expect(rows[0].views).toBe(12)
  })

  it.each(['/no-such-page', '/admin', '/blog/does-not-exist', 'https://example.com/', '/about?name=Priya', ''])('ignores %s', async (path) => {
    expect(await countVisit(payload, path)).toBe(false)
  })

  it('counts people, but not robots, other sites, staff or anyone who asks not to be', () => {
    const person = { 'user-agent': 'Mozilla/5.0 (Android 14) Chrome/130', 'sec-fetch-site': 'same-origin', cookie: 'theme=dark' }
    expect(isVisitor(new Headers(person))).toBe(true)
    for (const over of [{ 'user-agent': 'Googlebot/2.1' }, { 'sec-gpc': '1' }, { dnt: '1' }, { 'sec-fetch-site': 'cross-site' }, { cookie: 'a=b; payload-token=x' }] as Record<string, string>[]) {
      expect(isVisitor(new Headers({ ...person, ...over })), JSON.stringify(over)).toBe(false)
    }
    expect(isVisitor(new Headers())).toBe(false) // no browser sends nothing
  })

  it('is for the owner only, and nobody can write it through the API', async () => {
    await expect(payload.find({ collection: 'page-views', ...anon })).rejects.toThrow()
    await expect(payload.find({ collection: 'page-views', overrideAccess: false, user: as('receptionist') })).rejects.toThrow()
    await expect(payload.create({ collection: 'page-views', data: { day: '2030-01-01', path: '/', views: 9 }, overrideAccess: false, user: as('owner') })).rejects.toThrow()
  })
})

describe('the enquiry spreadsheet', () => {
  const row = (over: Partial<Enquiry>) =>
    ({ id: 1, name: 'A', phone: '+919876543210', message: 'm', status: 'new', consent: true, createdAt: '2027-01-01T20:00:00.000Z', updatedAt: '', ...over }) as Enquiry

  it('keeps commas, quotes, line breaks and Hindi in their own cell', () => {
    const csv = enquiriesCsv([row({ name: 'प्रिया', message: 'Knee, "left"\nside' })])
    expect(csv.startsWith('\uFEFF')).toBe(true) // Excel needs this to read Hindi
    expect(csv).toContain('"Knee, ""left""\nside"')
    expect(csv).toContain('"प्रिया"')
    expect(csv).toContain('"2 Jan 2027, 01:30"') // Indian time
    expect(csv).toContain('"98765 43210"')
  })

  it.each(['=1+1', '+1', '-1', '@SUM(A1)', '\t=1'])('does not let %j run as a formula', (name) => {
    expect(enquiriesCsv([row({ name })])).toContain(`"'${name}"`)
  })

  it('downloads for the owner only', async () => {
    const endpoint = (Enquiries.endpoints || []).find((e) => e.path === '/export')!
    const ask = (user: TypedUser | null) => endpoint.handler({ payload, user } as never)
    expect((await ask(null)).status).toBe(403)
    expect((await ask(as('receptionist'))).status).toBe(403)
    expect((await ask(as('editor'))).status).toBe(403)
    const ok = await ask(as('owner'))
    expect(ok.status).toBe(200)
    expect(ok.headers.get('content-disposition')).toMatch(/attachment; filename="enquiries-\d{4}-\d\d-\d\d\.csv"/)
    expect(ok.headers.get('cache-control')).toContain('no-store')
  })
})

describe('the dashboard', () => {
  it('counts an enquiry nobody answered within a day as overdue, oldest first', async () => {
    const before = await dashboardFacts(payload, as('receptionist'))
    const make = (name: string, hoursAgo: number, status = 'new') =>
      payload.create({ collection: 'enquiries', data: { name, phone: '+919876543210', message: 'Invented', consent: true, status, createdAt: new Date(Date.now() - hoursAgo * 3600_000).toISOString() } as never })
    await make(`Late ${uid}`, 30)
    await make(`Fresh ${uid}`, 1)
    await make(`Done ${uid}`, 40, 'called')
    const after = await dashboardFacts(payload, as('receptionist'))
    expect(after.enquiries!.new - before.enquiries!.new).toBe(2)
    expect(after.enquiries!.overdue - before.enquiries!.overdue).toBe(1)
    const times = after.enquiries!.waiting.map((e) => e.createdAt)
    expect(times).toEqual([...times].sort())
  })

  it('gives each role only its part', async () => {
    expect((await dashboardFacts(payload, as('receptionist'))).visits).toBeNull()
    const editor = await dashboardFacts(payload, as('editor'))
    expect([editor.enquiries, editor.visits]).toEqual([null, null])
    const owner = await dashboardFacts(payload, as('owner'))
    expect(owner.enquiries).not.toBeNull()
    expect(owner.visits).not.toBeNull()
  })
})
