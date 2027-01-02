import { getCategories, getSitemapDocs } from './content'
import { pagePath } from './menu'
import { categoryPath, contentPath } from './seo'

type Page = { path: string; updatedAt?: string }

/** Every page a visitor can open, for the sitemap and the visitor statistics. */
export async function publicPages(): Promise<Page[]> {
  const [services, posts, pages, categories] = await Promise.all([getSitemapDocs('services'), getSitemapDocs('posts'), getSitemapDocs('pages'), getCategories()])
  return [
    ...['/', '/about', '/services', '/blog', '/media', '/contact', '/reviews', '/social', '/privacy', '/terms'].map((path) => ({ path })),
    ...services.map((s) => ({ path: contentPath('services', s.slug), updatedAt: s.updatedAt })),
    ...posts.map((p) => ({ path: contentPath('blog', p.slug), updatedAt: p.updatedAt })),
    ...pages.map((p) => ({ path: pagePath(p.slug), updatedAt: p.updatedAt })),
    ...categories.map((c) => ({ path: categoryPath(c.slug) })),
  ]
}
