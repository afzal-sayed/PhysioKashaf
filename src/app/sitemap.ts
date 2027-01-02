import type { MetadataRoute } from 'next'

import { publicPages } from '@/lib/publicPages'
import { absolute } from '@/lib/seo'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  return (await publicPages()).map(({ path, updatedAt }) => ({ url: absolute(path), ...(updatedAt && { lastModified: updatedAt }) }))
}
