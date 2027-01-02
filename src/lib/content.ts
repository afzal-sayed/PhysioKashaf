import { unstable_cache } from 'next/cache.js'
import { getPayload } from 'payload'

import { menuLinks } from '@/lib/menu'
import config from '@/payload.config'

/**
 * Every public page reads content through these getters.
 * Queries run as an anonymous visitor (`overrideAccess: false`, no user), so
 * drafts and private collections can never leak into a page.
 * Publishing in the admin calls `revalidateTag` with the matching tag.
 */
const anon = { overrideAccess: false as const, user: null }

/**
 * Cached in production, refreshed by `revalidateTag` when content is published.
 * The build's own key keeps a new build from reusing content cached by an older one.
 * Outside production the cache is skipped so edits made by scripts or seeds show at once.
 */
function cached<A extends unknown[], R>(fn: (...args: A) => Promise<R>, key: string[], tags: string[]) {
  return process.env.NODE_ENV === 'production' ? unstable_cache(fn, [process.env.CONTENT_CACHE_KEY ?? '', ...key], { tags }) : fn
}

async function client() {
  return getPayload({ config: await config })
}

export const getPractice = cached(
  async () => (await client()).findGlobal({ slug: 'practice', depth: 0, ...anon }),
  ['practice'],
  ['practice'],
)

export const getPortfolio = cached(
  async () => (await client()).findGlobal({ slug: 'portfolio', depth: 1, ...anon }),
  ['portfolio'],
  ['portfolio', 'media'],
)

export const getHome = cached(
  async () => (await client()).findGlobal({ slug: 'home-page', depth: 2, ...anon }),
  ['home'],
  ['home', 'services', 'media'],
)

export const getServices = cached(
  async () =>
    (await (await client()).find({ collection: 'services', depth: 1, limit: 100, sort: 'order', ...anon })).docs,
  ['services'],
  ['services'],
)

export const getService = cached(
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
  ['services'],
)

export const getPosts = cached(
  async () =>
    (await (await client()).find({ collection: 'posts', depth: 1, limit: 50, sort: '-publishedAt', ...anon })).docs,
  ['posts'],
  ['posts', 'categories', 'services', 'media'],
)

/** The categories that published articles use, in the owner's order. */
export const getCategories = async () => {
  const used = (await getPosts()).map((p) => p.category).filter((c) => c !== null && typeof c === 'object')
  return [...new Map(used.map((c) => [c.id, c])).values()].sort((a, b) => a.order - b.order)
}

export const getPage = cached(
  async (slug: string) =>
    (
      await (await client()).find({
        collection: 'pages',
        depth: 2,
        limit: 1,
        where: { slug: { equals: slug } },
        ...anon,
      })
    ).docs[0] ?? null,
  ['page'],
  ['pages', 'videos', 'media'],
)

export const getMenu = cached(
  async () => {
    const payload = await client()
    const [menu, ticked] = await Promise.all([
      payload.findGlobal({ slug: 'menu', depth: 1, ...anon }),
      payload.find({ collection: 'pages', depth: 0, limit: 10, sort: 'createdAt', where: { inMenu: { equals: true } }, select: { slug: true, title: true }, ...anon }),
    ])
    return menuLinks(menu, ticked.docs)
  },
  ['menu'],
  ['menu', 'pages'],
)

export const getSocialPosts = cached(
  async () =>
    (await (await client()).find({ collection: 'social-posts', depth: 1, limit: 60, sort: '-postedAt', ...anon })).docs,
  ['social-posts'],
  ['social-posts', 'media'],
)

export const getReviews = cached(
  async () =>
    (await (await client()).find({ collection: 'reviews', depth: 1, limit: 50, sort: 'order', ...anon })).docs,
  ['reviews'],
  ['reviews', 'services'],
)

export const getPost = cached(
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
  ['posts', 'categories', 'services', 'media'],
)

export const getVideos = cached(
  async () =>
    (await (await client()).find({ collection: 'videos', depth: 1, limit: 50, sort: 'order', ...anon })).docs,
  ['videos'],
  ['videos'],
)

export const getFaqs = cached(
  async () => (await (await client()).find({ collection: 'faqs', depth: 0, limit: 100, sort: 'order', ...anon })).docs,
  ['faqs'],
  ['faqs'],
)

/** Every published page of a collection, without a limit, for the sitemap. */
const sitemapDocs = (collection: 'services' | 'posts' | 'pages') =>
  cached(
    async () =>
      (
        await (await client()).find({
          collection,
          depth: 0,
          pagination: false,
          select: { slug: true, updatedAt: true },
          ...anon,
        })
      ).docs,
    ['sitemap', collection],
    [collection],
  )

const sitemapGetters = { services: sitemapDocs('services'), posts: sitemapDocs('posts'), pages: sitemapDocs('pages') }

export const getSitemapDocs = (collection: 'services' | 'posts' | 'pages') => sitemapGetters[collection]()
