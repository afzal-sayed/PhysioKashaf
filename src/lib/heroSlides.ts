import type { HomePage } from '@/payload-types'

import { BOOK_HREF } from './contact'

export type HeroImage = { url: string; alt: string; illustrative?: boolean }

export type HeroSlide = {
  id: string
  heading: string
  subheading?: string | null
  image: HeroImage | null
  cta: { label: string; href: string }
  /** Set when the banner can be layered: a giant word behind a cut-out person. */
  layered?: { word: string | null; cutout: HeroImage | null }
}

export const MAX_SLIDES = 5
const DEFAULT_CTA = { label: 'Book an assessment', href: BOOK_HREF }

/** Admin links may point to this site (/page or #section) or to https. Anything else falls back to Book. */
function safeHref(href?: string | null) {
  const h = (href ?? '').trim()
  // Slides saved before the form had its own page.
  if (h === '#book' || h === '/#book') return BOOK_HREF
  if (/^(\/(?!\/)|#)/.test(h) || /^https:\/\//i.test(h)) return h
  return DEFAULT_CTA.href
}

function toImage(value: unknown): HeroImage | null {
  if (!value || typeof value !== 'object') return null
  const m = value as { url?: string | null; alt?: string; illustrative?: boolean | null }
  return m.url ? { url: m.url, alt: m.alt ?? '', illustrative: m.illustrative ?? true } : null
}

/**
 * One slide means a simple banner; two or more means a slider.
 * With no slides configured, the single hero heading, text and image form the banner.
 */
export function getHeroSlides(home: HomePage, city?: string | null): HeroSlide[] {
  // "[City]" in the hero text becomes the city saved under Practice.
  const fill = (text: string) => text.replaceAll('[City]', () => city?.trim() || '[City]')
  const configured = (home.slides ?? [])
    .filter((s) => (s.heading ?? '').trim() !== '')
    .slice(0, MAX_SLIDES)
    .map((s, i) => ({
      id: s.id ?? String(i),
      heading: fill(s.heading.trim()),
      subheading: s.subheading && fill(s.subheading),
      image: toImage(s.image),
      cta: { label: (s.ctaLabel ?? '').trim() || DEFAULT_CTA.label, href: safeHref(s.ctaHref) },
    }))
  if (configured.length > 0) return configured

  return [
    {
      id: 'default',
      heading: fill(home.heroHeading),
      subheading: home.heroSubheading && fill(home.heroSubheading),
      image: toImage(home.heroImage),
      cta: DEFAULT_CTA,
      // A plain photo without a cut-out cannot be layered; it keeps the classic banner.
      layered: home.heroImage && !home.heroCutout ? undefined : { word: home.heroWord?.trim() || null, cutout: toImage(home.heroCutout) },
    },
  ]
}
