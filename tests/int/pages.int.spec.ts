import { getPayload, type Payload, type TypedUser } from 'payload'
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest'

vi.mock('next/cache.js', () => ({ unstable_cache: (fn: unknown) => fn, revalidateTag: vi.fn() }))

import { getMenu, getPage } from '@/lib/content'
import { publicPages } from '@/lib/publicPages'
import { clinicData } from '@/lib/seo'
import { socialLinks } from '@/lib/social'
import config from '@/payload.config'
import type { Practice } from '@/payload-types'

let payload: Payload
const uid = `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 5)}`
const as = (role: 'owner' | 'receptionist' | 'editor') => ({ id: 1, role, collection: 'users' }) as unknown as TypedUser
const page = (slug: string, over = {}) => payload.create({ collection: 'pages', data: { title: `Page ${slug}`, slug: `${slug}-${uid}`, _status: 'published', ...over } as never })
const labels = async () => (await getMenu()).map((l) => l.label)

beforeAll(async () => {
  payload = await getPayload({ config: await config })
  await payload.updateGlobal({ slug: 'menu', data: { items: [] } })
})
afterAll(async () => {
  await payload.updateGlobal({ slug: 'menu', data: { items: [] } })
  await payload.delete({ collection: 'pages', where: { slug: { contains: uid } } })
  await payload.updateGlobal({ slug: 'practice', data: { social: { instagram: null, youtube: null, facebook: null, linkedin: null, x: null } } })
})

describe('pages made in the admin', () => {
  it.each(['about', 'admin', 'api', 'blog', 'contact', 'services', 'visit', 'dev', 'Home Visits', 'a/b', '-x', ''])('cannot have the address "%s"', async (slug) => {
    await expect(payload.create({ collection: 'pages', data: { title: 'T', slug, _status: 'published' } })).rejects.toThrow()
  })

  it('are public once published, and then in the sitemap', async () => {
    await page('open')
    await page('draft', { _status: 'draft' })
    expect((await getPage(`open-${uid}`))?.title).toBe('Page open')
    expect(await getPage(`draft-${uid}`)).toBeNull()
    const paths = (await publicPages()).map((p) => p.path)
    expect(paths).toContain(`/open-${uid}`)
    expect(paths).not.toContain(`/draft-${uid}`)
  })

  it('are drafts when an editor writes them, and closed to a receptionist', async () => {
    const data = { title: 'E', slug: `editor-${uid}` }
    await expect(payload.create({ collection: 'pages', data: { ...data, _status: 'published' }, overrideAccess: false, user: as('editor') })).rejects.toThrow()
    expect((await payload.create({ collection: 'pages', data, overrideAccess: false, user: as('editor'), draft: true }))._status).toBe('draft')
    await expect(payload.create({ collection: 'pages', data, overrideAccess: false, user: as('receptionist') })).rejects.toThrow()
  })
})

describe('the menu', () => {
  const standard = ['Services', 'About', 'Blog', 'Videos', 'Contact']

  it('is the usual one until the owner changes it', async () => {
    expect(await labels()).toEqual(standard)
  })

  it('gets a page at the end when its box is ticked, only while it is published', async () => {
    const p = await page('ticked', { inMenu: true })
    await page('ticked-draft', { inMenu: true, _status: 'draft' })
    expect(await labels()).toEqual([...standard, 'Page ticked'])
    await payload.update({ collection: 'pages', id: p.id, data: { _status: 'draft' } })
    expect(await labels()).toEqual(standard)
    await payload.update({ collection: 'pages', id: p.id, data: { _status: 'published' } })
  })

  it('follows the owner’s order and names, without repeats or unpublished pages', async () => {
    const ticked = (await payload.find({ collection: 'pages', where: { slug: { equals: `ticked-${uid}` } } })).docs[0]
    const draft = (await payload.find({ collection: 'pages', where: { slug: { equals: `ticked-draft-${uid}` } } })).docs[0]
    await payload.updateGlobal({
      slug: 'menu',
      data: {
        items: [
          { type: 'page', page: ticked.id, label: 'Home visits' },
          { type: 'site', site: '/contact' },
          { type: 'page', page: draft.id },
          { type: 'link', url: 'https://example.com/shop', label: 'Shop' },
          { type: 'site', site: '/contact', label: 'Again' },
        ],
      },
    })
    expect(await getMenu()).toEqual([
      { href: `/ticked-${uid}`, label: 'Home visits' },
      { href: '/contact', label: 'Contact' },
      { href: 'https://example.com/shop', label: 'Shop' },
    ])
  })

  it('refuses unsafe or incomplete links, and changes by anyone but the owner', async () => {
    const save = (item: object, more = {}) => payload.updateGlobal({ slug: 'menu', data: { items: [item] } as never, ...more })
    await expect(save({ type: 'link', label: 'Bad', url: 'javascript:alert(1)' })).rejects.toThrow()
    await expect(save({ type: 'link', label: 'Bad', url: 'http://example.com' })).rejects.toThrow()
    await expect(save({ type: 'link', url: 'https://example.com' })).rejects.toThrow() // no name to show
    await expect(save({ type: 'page' })).rejects.toThrow()
    await expect(save({ type: 'site', site: '/blog' }, { overrideAccess: false, user: as('editor') })).rejects.toThrow()
  })
})

describe('social links', () => {
  const save = (social: object) => payload.updateGlobal({ slug: 'practice', data: { social } })

  it('accepts a profile on the right site only', async () => {
    await expect(save({ instagram: 'https://www.instagram.com/clinic.name/' })).resolves.toBeTruthy()
    await expect(save({ instagram: 'https://evil.example/instagram.com' })).rejects.toThrow()
    await expect(save({ instagram: 'https://instagram.com.evil.example/x' })).rejects.toThrow()
    await expect(save({ youtube: 'http://youtube.com/@clinic' })).rejects.toThrow()
    await expect(save({ x: 'https://x.com/clinic', facebook: 'https://m.facebook.com/clinic' })).resolves.toBeTruthy()
  })

  it('shows only those filled in, and tells search engines about them', () => {
    const practice = { name: 'P', city: 'C', phone: '', social: { instagram: 'https://www.instagram.com/a/', youtube: '', x: null } } as unknown as Practice
    expect(socialLinks(practice)).toEqual([{ label: 'Instagram', href: 'https://www.instagram.com/a/' }])
    expect(clinicData(practice).sameAs).toEqual(['https://www.instagram.com/a/'])
    expect(clinicData({ ...practice, social: undefined }).sameAs).toBeUndefined()
  })
})

describe('videos', () => {
  const video = (videoUrl: string) => payload.create({ collection: 'videos', data: { title: `V ${uid}`, videoUrl, order: 1, _status: 'published' } })

  it('need one post’s link and no picture', async () => {
    await expect(video('https://www.instagram.com/clinic.name/')).rejects.toThrow()
    await expect(video('https://www.instagram.com/reel/AbC_-12345/')).resolves.toMatchObject({ _status: 'published' })
  })
})
