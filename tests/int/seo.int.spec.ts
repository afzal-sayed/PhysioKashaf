import { getPayload } from 'payload'
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest'

vi.mock('next/cache.js', () => ({
  unstable_cache: (fn: unknown) => fn,
  revalidateTag: vi.fn(),
}))

import { getSitemapDocs } from '@/lib/content'
import { articleData, breadcrumbData, clinicData, contentPath, jsonLd, pageMetadata, siteUrl, videoData, withCity } from '@/lib/seo'
import config from '@/payload.config'
import type { Media, Post, Practice, Video } from '@/payload-types'

const practice = {
  id: 1,
  name: 'PhysioKashaf',
  city: 'Pune',
  phone: '98765 43210',
  address: '1 Example Road',
} as Practice

const blank = { ...practice, city: '[City]', phone: '[Phone number]', address: '[Clinic address]' } as Practice

const photo = { id: 1, alt: 'A stretch', url: '/api/media/file/a.webp', width: 1600, height: 800 } as Media

const post = {
  id: 1,
  title: 'Easing a stiff neck',
  slug: 'stiff-neck',
  excerpt: 'Short text',
  author: 'Asha Example',
  publishedAt: '2026-12-01T00:00:00.000Z',
  updatedAt: '2026-12-05T00:00:00.000Z',
  createdAt: '2026-12-01T00:00:00.000Z',
} as Post

const video = {
  id: 1,
  title: 'Neck stretches',
  videoUrl: 'https://youtu.be/abcdefghijk',
  thumbnail: photo,
  createdAt: '2026-12-02T00:00:00.000Z',
} as Video

afterEach(() => vi.unstubAllEnvs())

describe('site address', () => {
  it('uses only the origin of SITE_URL', () => {
    vi.stubEnv('SITE_URL', 'https://example.org/some/path/')
    expect(siteUrl()).toBe('https://example.org')
  })

  it('falls back to the local address when SITE_URL is empty or not a web address', () => {
    for (const value of ['', 'example.org', 'ftp://example.org']) {
      vi.stubEnv('SITE_URL', value)
      expect(siteUrl(), value).toBe('http://localhost:3000')
    }
  })

  it('escapes characters that would break a link or the sitemap', () => {
    expect(contentPath('services', 'neck & back')).toBe('/services/neck%20%26%20back')
  })
})

describe('page metadata', () => {
  it('adds the city only once the owner has supplied it', () => {
    expect(withCity('Sports injuries', 'Pune')).toBe('Sports injuries in Pune')
    expect(withCity('Sports injuries', '[City]')).toBe('Sports injuries')
  })

  it('uses the text typed in the admin before the automatic text', () => {
    const m = pageMetadata({ practice, path: '/x', title: 'Auto', description: 'Auto text', seo: { title: 'Typed', description: 'Typed text' } })
    expect(m.title).toBe('Typed')
    expect(m.description).toBe('Typed text')
    expect(m.openGraph).toMatchObject({ title: 'Typed', description: 'Typed text' })
  })

  it('ignores admin fields that hold only spaces', () => {
    const m = pageMetadata({ practice, path: '/x', title: 'Auto', description: 'Auto text', seo: { title: '  ', description: '' } })
    expect(m.title).toBe('Auto | PhysioKashaf')
    expect(m.description).toBe('Auto text')
  })

  it('shares the chosen image, then the page image, then the site card', () => {
    const chosen = { ...photo, url: '/api/media/file/chosen.webp' } as Media
    const image = (seoImage?: Media, pageImage?: Media) =>
      JSON.stringify(pageMetadata({ practice, path: '/x', title: 't', description: 'd', image: pageImage, seo: { image: seoImage } }).openGraph?.images)
    expect(image(chosen, photo)).toContain('chosen.webp')
    expect(image(undefined, photo)).toContain('a.webp')
    expect(image()).toContain('/social-card.png')
  })

  it('states the size of the shared copy, not of the original photo', () => {
    const m = pageMetadata({ practice, path: '/x', title: 't', description: 'd', image: photo })
    expect(m.openGraph?.images).toMatchObject([{ width: 1200, height: 600, alt: 'A stretch' }])
  })
})

describe('structured data', () => {
  it('describes the clinic with an international phone number', () => {
    expect(clinicData(practice)).toMatchObject({
      '@type': 'Physiotherapy',
      name: 'PhysioKashaf',
      telephone: '+919876543210',
      address: { '@type': 'PostalAddress', streetAddress: '1 Example Road', addressLocality: 'Pune', addressCountry: 'IN' },
    })
  })

  it('never publishes a placeholder as a fact', () => {
    const data = JSON.stringify([clinicData(blank), articleData({ ...post, author: '[Author name]' }, blank)])
    expect(data).not.toMatch(/\[[A-Z]/)
  })

  it('describes an article with its author and dates', () => {
    expect(articleData(post, practice)).toMatchObject({
      '@type': 'BlogPosting',
      headline: 'Easing a stiff neck',
      author: { '@type': 'Person', name: 'Asha Example' },
      datePublished: '2026-12-01T00:00:00.000Z',
      dateModified: '2026-12-05T00:00:00.000Z',
    })
  })

  it('describes a video with its player address, and skips one without a usable picture or link', () => {
    expect(videoData(video)).toMatchObject({
      '@type': 'VideoObject',
      name: 'Neck stretches',
      uploadDate: '2026-12-02T00:00:00.000Z',
      embedUrl: 'https://www.youtube-nocookie.com/embed/abcdefghijk',
    })
    expect(videoData({ ...video, publishedAt: '2025-01-01T00:00:00.000Z' })).toMatchObject({ uploadDate: '2025-01-01T00:00:00.000Z' })
    expect(videoData({ ...video, thumbnail: 5 })).toBeNull()
    expect(videoData({ ...video, videoUrl: 'javascript:alert(1)' })).toBeNull()
  })

  it('numbers the breadcrumbs from the home page', () => {
    const { itemListElement } = breadcrumbData([{ label: 'Blog', href: '/blog' }, { label: 'Article', name: 'Easing a stiff neck' }])
    expect(itemListElement.map((i) => [i.position, i.name])).toEqual([[1, 'Home'], [2, 'Blog'], [3, 'Easing a stiff neck']])
    expect(itemListElement[2]).not.toHaveProperty('item')
  })

  it('cannot be closed early by text typed in the admin', () => {
    expect(jsonLd({ name: '</script><script>alert(1)</script>' })).not.toContain('<')
    expect(JSON.parse(jsonLd({ name: '</script>' }))).toEqual({ name: '</script>' })
  })
})

describe('sitemap content', () => {
  const uid = Date.now().toString(36)

  beforeAll(async () => {
    const payload = await getPayload({ config: await config })
    for (const status of ['published', 'draft'] as const) {
      await payload.create({ collection: 'services', data: { title: 't', slug: `map-${status}-${uid}`, summary: 's', order: 1, _status: status } })
      await payload.create({ collection: 'posts', data: { title: 't', slug: `map-${status}-${uid}`, excerpt: 'e', author: 'a', _status: status } })
    }
  })

  it('lists published pages and never drafts', async () => {
    for (const collection of ['services', 'posts'] as const) {
      const slugs = (await getSitemapDocs(collection)).map((d) => d.slug)
      expect(slugs).toContain(`map-published-${uid}`)
      expect(slugs).not.toContain(`map-draft-${uid}`)
    }
  })
})
