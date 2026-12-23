import type { MetadataRoute } from 'next'

import { absolute } from '@/lib/seo'

export default function robots(): MetadataRoute.Robots {
  return {
    // Photos are served from the API, so image search needs that one folder.
    rules: { userAgent: '*', allow: ['/', '/api/media/file/'], disallow: ['/admin', '/portal', '/api/'] },
    sitemap: absolute('/sitemap.xml'),
  }
}
