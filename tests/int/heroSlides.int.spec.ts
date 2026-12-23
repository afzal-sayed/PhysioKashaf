import { describe, expect, it } from 'vitest'

import { getHeroSlides } from '@/lib/heroSlides'
import type { HomePage } from '@/payload-types'

const base = { id: 1, heroHeading: 'Move freely again.', heroSubheading: 'Sub', updatedAt: '', createdAt: '' } as HomePage

describe('getHeroSlides', () => {
  it('falls back to one simple banner built from the hero fields when no slides are set', () => {
    const slides = getHeroSlides(base)
    expect(slides).toHaveLength(1)
    expect(slides[0].heading).toBe('Move freely again.')
    expect(slides[0].cta.href).toBe('/contact#book')
  })

  it('puts the saved city in the hero text, on the banner and on slides', () => {
    const text = 'Physiotherapy in [City]'
    expect(getHeroSlides({ ...base, heroSubheading: text }, 'Pune')[0].subheading).toBe('Physiotherapy in Pune')
    expect(getHeroSlides({ ...base, slides: [{ heading: text, subheading: text }] }, 'Pune')[0]).toMatchObject({
      heading: 'Physiotherapy in Pune',
      subheading: 'Physiotherapy in Pune',
    })
    expect(getHeroSlides({ ...base, heroSubheading: text }, '')[0].subheading).toBe(text)
  })

  it('uses the slides when there are several', () => {
    const slides = getHeroSlides({
      ...base,
      slides: [
        { id: 'a', heading: 'One', ctaLabel: 'Book', ctaHref: '#book' },
        { id: 'b', heading: 'Two', ctaLabel: 'About', ctaHref: '/about' },
      ],
    })
    expect(slides.map((s) => s.heading)).toEqual(['One', 'Two'])
  })

  it('a single configured slide is still a simple banner', () => {
    expect(getHeroSlides({ ...base, slides: [{ id: 'a', heading: 'Only one' }] })).toHaveLength(1)
  })

  it('skips slides without a heading and keeps at most five', () => {
    const many = Array.from({ length: 8 }, (_, i) => ({ id: String(i), heading: i === 1 ? '' : `Slide ${i}` }))
    const slides = getHeroSlides({ ...base, slides: many })
    expect(slides.length).toBeLessThanOrEqual(5)
    expect(slides.every((s) => s.heading)).toBe(true)
  })

  it('only allows internal links and https links for the button', () => {
    const slides = getHeroSlides({
      ...base,
      slides: [
        { id: 'a', heading: 'A', ctaLabel: 'Go', ctaHref: 'javascript:alert(1)' },
        { id: 'b', heading: 'B', ctaLabel: 'Go', ctaHref: 'https://example.com/x' },
        { id: 'c', heading: 'C', ctaLabel: 'Go', ctaHref: '/services/back-pain' },
      ],
    })
    expect(slides[0].cta.href).toBe('/contact#book')
    expect(slides[1].cta.href).toBe('https://example.com/x')
    expect(slides[2].cta.href).toBe('/services/back-pain')
  })
})
