import { notFound } from 'next/navigation'

import { Hero } from '@/components/home/Hero'
import type { HeroSlide } from '@/lib/heroSlides'

// Test fixture for the slider with three slides. Not available in production.
export default function HeroSliderFixture() {
  if (process.env.NODE_ENV === 'production') notFound()

  const slides: HeroSlide[] = [
    { id: 'a', heading: 'Slide one heading', subheading: 'First slide.', image: { url: '/img/hero.webp', alt: 'A woman stretching', illustrative: true }, cta: { label: 'Book an assessment', href: '#book' } },
    { id: 'b', heading: 'Slide two heading', subheading: 'Second slide.', image: { url: '/img/band.webp', alt: 'An older woman exercising', illustrative: true }, cta: { label: 'About us', href: '/about' } },
    { id: 'c', heading: 'Slide three heading', subheading: 'Third slide, no photo.', image: null, cta: { label: 'Contact', href: '/contact' } },
  ]
  return <Hero slides={slides} />
}
