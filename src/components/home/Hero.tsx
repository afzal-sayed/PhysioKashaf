import type { HeroSlide } from '@/lib/heroSlides'

import styles from './Hero.module.css'
import { HeroSlider } from './HeroSlider'
import { LayeredHero } from './LayeredHero'
import { HeroSlideView } from './HeroSlideView'

/**
 * One slide renders as a simple banner. Two or more render as a slider.
 * The banner built from the plain hero fields is layered when it has a cut-out (or no photo at all).
 */
export function Hero({ slides, practiceName = '' }: { slides: HeroSlide[]; practiceName?: string }) {
  if (slides.length === 1 && slides[0].layered) {
    return (
      <section id="hero" aria-labelledby="hero-title">
        <LayeredHero slide={slides[0]} practiceName={practiceName} />
      </section>
    )
  }

  const views = slides.map((slide, i) => (
    <HeroSlideView key={slide.id} slide={slide} first={i === 0} />
  ))

  if (slides.length < 2) {
    return (
      <section id="hero" className={styles.hero} aria-labelledby="hero-title">
        {views}
      </section>
    )
  }

  return (
    <section id="hero" className={styles.hero} aria-roledescription="carousel" aria-label="Highlights">
      <HeroSlider>{views}</HeroSlider>
    </section>
  )
}
