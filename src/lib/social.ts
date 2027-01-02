import type { Practice } from '@/payload-types'

import { toEmbedUrl } from './video'

export const SOCIAL_SITES = [
  { name: 'instagram', label: 'Instagram', hosts: ['instagram.com'], example: 'https://www.instagram.com/your.name' },
  { name: 'youtube', label: 'YouTube', hosts: ['youtube.com'], example: 'https://www.youtube.com/@yourname' },
  { name: 'facebook', label: 'Facebook', hosts: ['facebook.com', 'fb.com'], example: 'https://www.facebook.com/yourname' },
  { name: 'linkedin', label: 'LinkedIn', hosts: ['linkedin.com'], example: 'https://www.linkedin.com/in/yourname' },
  { name: 'x', label: 'X', hosts: ['x.com', 'twitter.com'], example: 'https://x.com/yourname' },
] as const

/** True for an https link to one of the sites, or to a part of it such as m.facebook.com. */
export function isOn(hosts: readonly string[], link: string) {
  try {
    const { protocol, hostname } = new URL(link)
    return protocol === 'https:' && hosts.some((h) => hostname === h || hostname.endsWith(`.${h}`))
  } catch {
    return false
  }
}

/** Which site a post is on, or null when it is on neither. */
export const postSite = (link: string) => (isOn(['instagram.com'], link) ? 'Instagram' : isOn(['youtube.com', 'youtu.be'], link) ? 'YouTube' : null)

/** True for a link to a single Instagram or YouTube post that can be shown on the page. */
export const isPost = (link: string) => postSite(link.trim()) !== null && toEmbedUrl(link) !== null

/** The profiles the owner has filled in. */
export const socialLinks = (practice: Practice) =>
  SOCIAL_SITES.flatMap(({ name, label }) => {
    const href = practice.social?.[name]?.trim()
    return href ? [{ label, href }] : []
  })
