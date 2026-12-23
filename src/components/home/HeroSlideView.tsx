import { getImageProps } from 'next/image'

import type { HeroSlide } from '@/lib/heroSlides'

import styles from './Hero.module.css'

/**
 * One hero slide: image with gentle parallax, a frosted-glass text panel and one button.
 * Only the first slide uses the h1 and a priority image.
 */
export function HeroSlideView({ slide, first, bundledFallback }: { slide: HeroSlide; first: boolean; bundledFallback: boolean }) {
  const common = { alt: slide.image?.alt ?? 'A woman stretching her shoulder', fill: true, sizes: '100vw', quality: 70 }
  const priority = first ? { priority: true, fetchPriority: 'high' as const } : { loading: 'lazy' as const }

  let picture: React.ReactNode = null
  let label = false
  if (slide.image) {
    const img = getImageProps({ ...common, ...priority, src: slide.image.url })
    // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
    picture = <img {...img.props} className={styles.img} />
    label = slide.image.illustrative !== false
  } else if (bundledFallback) {
    const wide = getImageProps({ ...common, ...priority, src: '/img/hero.webp' })
    const phone = getImageProps({ ...common, ...priority, src: '/img/hero-m.webp' })
    picture = (
      <>
        <source media="(max-width: 799px)" srcSet={phone.props.srcSet} sizes="100vw" />
        {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
        <img {...wide.props} className={styles.img} />
      </>
    )
    label = true
  }

  const Heading = first ? 'h1' : 'h2'
  return (
    <div className={styles.slide}>
      {picture && (
        <picture className={styles.picture} data-parallax="24">
          {picture}
        </picture>
      )}
      {label && <span className={styles.label}>Illustrative image</span>}
      <div className={`wrap ${styles.content}`}>
        <div className={styles.panel}>
          <Heading id={first ? 'hero-title' : undefined}>{slide.heading}</Heading>
          {slide.subheading && <p>{slide.subheading}</p>}
          <a className="btn" href={slide.cta.href}>
            {slide.cta.label}
          </a>
        </div>
      </div>
    </div>
  )
}
