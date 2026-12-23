import sharp from 'sharp'
import { getPayload, type Payload } from 'payload'
import { beforeAll, describe, expect, it } from 'vitest'

import config from '@/payload.config'

let payload: Payload
const uid = Date.now().toString(36)

async function png() {
  const data = await sharp({
    create: { width: 8, height: 8, channels: 3, background: '#0a7' },
  })
    .png()
    .toBuffer()
  return { data, mimetype: 'image/png', name: `t-${uid}-${Math.random()}.png`, size: data.length }
}

// Anonymous request: Local API with access control switched on and no user.
const anon = { overrideAccess: false as const, user: null }

describe('access control', () => {
  beforeAll(async () => {
    payload = await getPayload({ config: await config })

    await payload.create({
      collection: 'services',
      data: { title: `Pub ${uid}`, slug: `pub-${uid}`, summary: 's', order: 1, _status: 'published' },
    })
    await payload.create({
      collection: 'services',
      data: { title: `Draft ${uid}`, slug: `draft-${uid}`, summary: 's', order: 2, _status: 'draft' },
    })
    await payload.create({
      collection: 'posts',
      data: { title: `Pub ${uid}`, slug: `post-pub-${uid}`, excerpt: 'e', author: 'Test author', _status: 'published' },
    })
    await payload.create({
      collection: 'posts',
      data: { title: `Draft ${uid}`, slug: `post-draft-${uid}`, excerpt: 'e', author: 'Test author', _status: 'draft' },
    })
    await payload.create({
      collection: 'enquiries',
      data: { name: 'Test Person', phone: '+910000000000', message: 'Invented test', consent: true, status: 'new' },
    })
  })

  it('anonymous can read published services', async () => {
    const r = await payload.find({ collection: 'services', where: { slug: { equals: `pub-${uid}` } }, ...anon })
    expect(r.totalDocs).toBe(1)
  })

  it('anonymous cannot read draft services', async () => {
    const r = await payload.find({
      collection: 'services',
      draft: true,
      where: { slug: { equals: `draft-${uid}` } },
      ...anon,
    })
    expect(r.totalDocs).toBe(0)
  })

  it('anonymous can read published posts but not drafts', async () => {
    const pub = await payload.find({ collection: 'posts', where: { slug: { equals: `post-pub-${uid}` } }, ...anon })
    const draft = await payload.find({
      collection: 'posts',
      draft: true,
      where: { slug: { equals: `post-draft-${uid}` } },
      ...anon,
    })
    expect(pub.totalDocs).toBe(1)
    expect(draft.totalDocs).toBe(0)
  })

  it('anonymous cannot read enquiries', async () => {
    await expect(payload.find({ collection: 'enquiries', ...anon })).rejects.toThrow()
  })

  it('anonymous cannot create enquiries directly', async () => {
    await expect(
      payload.create({
        collection: 'enquiries',
        data: { name: 'x', phone: '1', message: 'x', consent: true, status: 'new' },
        ...anon,
      }),
    ).rejects.toThrow()
  })

  it('anonymous cannot create users', async () => {
    await expect(
      payload.create({
        collection: 'users',
        data: { email: `a-${uid}@example.test`, password: 'Test-pass-123!', role: 'editor' },
        ...anon,
      }),
    ).rejects.toThrow()
  })

  it('anonymous cannot upload media', async () => {
    await expect(
      payload.create({ collection: 'media', data: { alt: 'x' }, file: await png(), ...anon }),
    ).rejects.toThrow()
  })

  it('media upload without alt is rejected', async () => {
    await expect(
      payload.create({ collection: 'media', data: {} as { alt: string }, file: await png() }),
    ).rejects.toThrow()
  })

  it('media upload with alt succeeds for staff', async () => {
    const doc = await payload.create({ collection: 'media', data: { alt: 'A test image' }, file: await png() })
    expect(doc.alt).toBe('A test image')
  })

  it('globals are readable by anonymous and not writable', async () => {
    const practice = await payload.findGlobal({ slug: 'practice', ...anon })
    expect(practice).toBeDefined()
    await expect(
      payload.updateGlobal({ slug: 'practice', data: { name: 'Hacked' }, ...anon }),
    ).rejects.toThrow()
  })
})
