import { unstable_cache } from 'next/cache.js'
import { getPayload } from 'payload'

import config from '@/payload.config'

/**
 * Every public page reads content through these getters.
 * Queries run as an anonymous visitor (`overrideAccess: false`, no user), so
 * drafts and private collections can never leak into a page.
 * Publishing in the admin calls `revalidateTag` with the matching tag.
 */
const anon = { overrideAccess: false as const, user: null }

async function client() {
  return getPayload({ config: await config })
}

export const getPractice = unstable_cache(
  async () => (await client()).findGlobal({ slug: 'practice', depth: 0, ...anon }),
  ['practice'],
  { tags: ['practice'] },
)

export const getHome = unstable_cache(
  async () => (await client()).findGlobal({ slug: 'home-page', depth: 2, ...anon }),
  ['home'],
  { tags: ['home', 'services', 'media'] },
)

export const getServices = unstable_cache(
  async () =>
    (await (await client()).find({ collection: 'services', depth: 1, limit: 100, sort: 'order', ...anon })).docs,
  ['services'],
  { tags: ['services'] },
)

export const getService = unstable_cache(
  async (slug: string) =>
    (
      await (await client()).find({
        collection: 'services',
        depth: 1,
        limit: 1,
        where: { slug: { equals: slug } },
        ...anon,
      })
    ).docs[0] ?? null,
  ['service'],
  { tags: ['services'] },
)

export const getPosts = unstable_cache(
  async () =>
    (await (await client()).find({ collection: 'posts', depth: 1, limit: 50, sort: '-publishedAt', ...anon })).docs,
  ['posts'],
  { tags: ['posts'] },
)

export const getPost = unstable_cache(
  async (slug: string) =>
    (
      await (await client()).find({
        collection: 'posts',
        depth: 1,
        limit: 1,
        where: { slug: { equals: slug } },
        ...anon,
      })
    ).docs[0] ?? null,
  ['post'],
  { tags: ['posts'] },
)

export const getVideos = unstable_cache(
  async () =>
    (await (await client()).find({ collection: 'videos', depth: 1, limit: 50, sort: 'order', ...anon })).docs,
  ['videos'],
  { tags: ['videos'] },
)

export const getFaqs = unstable_cache(
  async () => (await (await client()).find({ collection: 'faqs', depth: 0, limit: 100, sort: 'order', ...anon })).docs,
  ['faqs'],
  { tags: ['faqs'] },
)
