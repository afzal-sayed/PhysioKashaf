import type { MetadataRoute } from 'next'

import { getSitemapDocs } from '@/lib/content'
import { absolute, contentPath } from '@/lib/seo'

const pages = ['/', '/about', '/services', '/blog', '/media', '/contact', '/privacy', '/terms']

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [services, posts] = await Promise.all([getSitemapDocs('services'), getSitemapDocs('posts')])
  return [
    ...pages.map((path) => ({ url: absolute(path) })),
    ...services.map((s) => ({ url: absolute(contentPath('services', s.slug)), lastModified: s.updatedAt })),
    ...posts.map((p) => ({ url: absolute(contentPath('blog', p.slug)), lastModified: p.updatedAt })),
  ]
}
