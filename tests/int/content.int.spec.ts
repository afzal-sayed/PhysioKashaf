import { getPayload } from 'payload'
import { beforeAll, describe, expect, it, vi } from 'vitest'

// Run the getters without Next's cache so they can be tested directly.
vi.mock('next/cache.js', () => ({
  unstable_cache: (fn: unknown) => fn,
  revalidateTag: vi.fn(),
}))

import config from '@/payload.config'
import { getFaqs, getPractice, getService, getServices } from '@/lib/content'

const uid = Date.now().toString(36)

describe('content getters', () => {
  beforeAll(async () => {
    const payload = await getPayload({ config: await config })
    await payload.create({
      collection: 'services',
      data: { title: `G pub ${uid}`, slug: `g-pub-${uid}`, summary: 's', order: 1, _status: 'published' },
    })
    await payload.create({
      collection: 'services',
      data: { title: `G draft ${uid}`, slug: `g-draft-${uid}`, summary: 's', order: 2, _status: 'draft' },
    })
  })

  it('getServices returns published services only', async () => {
    const slugs = (await getServices()).map((s) => s.slug)
    expect(slugs).toContain(`g-pub-${uid}`)
    expect(slugs).not.toContain(`g-draft-${uid}`)
  })

  it('getService returns null for a draft and the doc for a published one', async () => {
    expect(await getService(`g-draft-${uid}`)).toBeNull()
    expect((await getService(`g-pub-${uid}`))?.title).toBe(`G pub ${uid}`)
  })

  it('getPractice returns obvious placeholders until the owner edits them', async () => {
    const p = await getPractice()
    expect(p.name).toBeTruthy()
  })

  it('getFaqs returns an array', async () => {
    expect(Array.isArray(await getFaqs())).toBe(true)
  })
})
