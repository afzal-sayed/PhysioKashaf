import type { HeroSlide } from '@/lib/heroSlides'

import styles from './Hero.module.css'
import { HeroSlider } from './HeroSlider'
import { HeroSlideView } from './HeroSlideView'

/**
 * One slide renders as a simple banner. Two or more render as a slider.
 * The slide built from the plain hero fields (id "default") falls back to the bundled illustration.
 */
export function Hero({ slides }: { slides: HeroSlide[] }) {
  const views = slides.map((slide, i) => (
    <HeroSlideView key={slide.id} slide={slide} first={i === 0} bundledFallback={slide.id === 'default'} />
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
