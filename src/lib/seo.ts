import type { Metadata } from 'next'

import type { Media, Post, Practice, Service, Video } from '@/payload-types'

import { telHref } from './contact'
import { pageTitle } from './format'
import { socialLinks } from './social'
import { toEmbedUrl } from './video'

/** The public address of the site, set by SITE_URL. Built into the site, so set it before building. */
export function siteUrl() {
  try {
    const url = new URL(process.env.SITE_URL ?? '')
    if (url.protocol === 'https:' || url.protocol === 'http:') return url.origin
  } catch {
    // Not set, or not a full web address.
  }
  return 'http://localhost:3000'
}

export const absolute = (path: string) => new URL(path, siteUrl()).toString()

export const categoryPath = (slug: string) => `/blog/category/${encodeURIComponent(slug)}`

export const contentPath = (section: 'services' | 'blog', slug: string) => `/${section}/${encodeURIComponent(slug)}`

/** The text, or undefined while it is empty or still a placeholder such as "[City]". */
function real(value?: string | null) {
  const text = value?.trim()
  return text && !/\[[^\]]*\]/.test(text) ? text : undefined
}

export const withCity = (title: string, city?: string | null) => (real(city) ? `${title} in ${real(city)}` : title)

const SHARE_WIDTH = 1200

/** A resized copy for link previews. The optimizer sends JPEG or PNG to apps that cannot show WebP. */
function shareImage(image?: Media | number | null) {
  if (!image || typeof image !== 'object' || !image.url || !image.width || !image.height) return null
  const width = Math.min(SHARE_WIDTH, image.width)
  return {
    url: `/_next/image?url=${encodeURIComponent(image.url)}&w=${SHARE_WIDTH}&q=75`,
    width,
    height: Math.round((image.height * width) / image.width),
    alt: image.alt,
  }
}

type PageInfo = {
  practice: Practice
  path: string
  /** Used unless the owner typed a title. The practice name is added. */
  title: string
  description: string
  /** What the owner typed under "Search and sharing". */
  seo?: Service['seo']
  image?: Media | number | null
  article?: Pick<Post, 'publishedAt' | 'updatedAt'>
}

export function pageMetadata({ practice, path, title, description, seo, image, article }: PageInfo): Metadata {
  const shown = {
    title: seo?.title?.trim() || pageTitle(title, practice.name),
    description: seo?.description?.trim() || description,
  }
  const images = [
    shareImage(seo?.image) ?? shareImage(image) ?? { url: '/social-card.png', width: 1200, height: 630, alt: `${practice.name} physiotherapy` },
  ]
  const common = { ...shown, url: path, siteName: practice.name, locale: 'en_IN', images }
  return {
    ...shown,
    alternates: { canonical: path },
    openGraph: article
      ? { ...common, type: 'article', publishedTime: article.publishedAt ?? undefined, modifiedTime: article.updatedAt }
      : { ...common, type: 'website' },
    twitter: { card: 'summary_large_image' },
  }
}

/** JSON for a script tag. "<" is escaped so that text typed in the admin cannot close the tag. */
export const jsonLd = (data: object) => JSON.stringify(data).replace(/</g, '\\u003c')

const context = { '@context': 'https://schema.org' } as const

export function clinicData(practice: Practice) {
  const tel = telHref(practice.phone)
  const profiles = socialLinks(practice).map((s) => s.href)
  return {
    ...context,
    '@type': 'Physiotherapy',
    '@id': absolute('/#clinic'),
    name: practice.name,
    url: absolute('/'),
    image: absolute('/social-card.png'),
    sameAs: profiles.length > 0 ? profiles : undefined,
    telephone: tel.startsWith('tel:') ? tel.slice(4) : undefined,
    address:
      real(practice.address) || real(practice.city)
        ? {
            '@type': 'PostalAddress',
            streetAddress: real(practice.address),
            addressLocality: real(practice.city),
            addressCountry: 'IN',
          }
        : undefined,
  }
}

export function articleData(post: Post, practice: Practice) {
  const image = shareImage(post.coverImage)
  const author = real(post.author)
  return {
    ...context,
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    image: image ? absolute(image.url) : undefined,
    datePublished: post.publishedAt ?? undefined,
    dateModified: post.updatedAt,
    author: author ? { '@type': 'Person', name: author } : undefined,
    publisher: { '@type': 'Organization', name: practice.name, url: absolute('/') },
    mainEntityOfPage: absolute(contentPath('blog', post.slug)),
  }
}

export function videoData(video: Video) {
  const image = shareImage(video.thumbnail)
  const embedUrl = toEmbedUrl(video.videoUrl)
  if (!image || !embedUrl) return null
  return {
    ...context,
    '@type': 'VideoObject',
    name: video.title,
    description: video.description?.trim() || video.title,
    thumbnailUrl: absolute(image.url),
    uploadDate: video.publishedAt ?? video.createdAt,
    embedUrl: embedUrl.split('?autoplay=')[0],
  }
}

export type Crumb = {
  label: string
  href?: string
  /** The full name for search engines, when the label is shortened. */
  name?: string
}

export function breadcrumbData(crumbs: Crumb[]) {
  return {
    ...context,
    '@type': 'BreadcrumbList',
    itemListElement: [{ label: 'Home', href: '/' } as Crumb, ...crumbs].map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name ?? c.label,
      ...(c.href ? { item: absolute(c.href) } : {}),
    })),
  }
}
