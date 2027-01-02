import type { Menu, Page } from '@/payload-types'

export type MenuLink = { href: string; label: string }

/** The built-in pages that can be in the menu. */
export const SITE_PAGES = [
  { value: '/services', label: 'Services' },
  { value: '/about', label: 'About' },
  { value: '/blog', label: 'Blog' },
  { value: '/media', label: 'Videos' },
  { value: '/contact', label: 'Contact' },
  { value: '/reviews', label: 'Reviews' },
  { value: '/social', label: 'Social' },
] as const

/** The usual menu is the first five of them. */
const USUAL = SITE_PAGES.slice(0, 5)

export const MAX_MENU = 10

/** Addresses the site uses itself, so a page made in the admin cannot have them. */
const TAKEN = ['about', 'admin', 'api', 'blog', 'book', 'contact', 'dev', 'img', 'login', 'media', 'my', 'portal', 'privacy', 'reviews', 'services', 'social', 'terms', 'visit']

export const pagePath = (slug: string) => `/${encodeURIComponent(slug)}`

export function slugProblem(slug?: string | null) {
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug ?? '')) return 'Use small letters, numbers and single dashes, for example home-visits.'
  return TAKEN.includes(slug!) ? 'The site already uses this address. Choose another.' : null
}

/** The owner's menu, or the usual one, and then pages whose "show in the menu" box is ticked. */
export function menuLinks(menu: Menu, ticked: Pick<Page, 'slug' | 'title'>[]): MenuLink[] {
  const chosen = (menu.items ?? []).flatMap((item): MenuLink[] => {
    const label = item.label?.trim()
    if (item.type === 'page') {
      // An unpublished page arrives here as a number only.
      return item.page && typeof item.page === 'object' ? [{ href: pagePath(item.page.slug), label: label || item.page.title }] : []
    }
    if (item.type === 'link') return item.url && label ? [{ href: item.url, label }] : []
    const page = SITE_PAGES.find((p) => p.value === item.site)
    return page ? [{ href: page.value, label: label || page.label }] : []
  })
  const links = chosen.length > 0 ? chosen : USUAL.map((p) => ({ href: p.value, label: p.label }))
  const all = [...links, ...ticked.map((p) => ({ href: pagePath(p.slug), label: p.title }))]
  return all.filter((l, i) => all.findIndex((o) => o.href === l.href) === i).slice(0, MAX_MENU)
}
