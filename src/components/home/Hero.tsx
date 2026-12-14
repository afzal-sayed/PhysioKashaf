import { getImageProps } from 'next/image'

import type { HomePage } from '@/payload-types'

import styles from './Hero.module.css'

export function Hero({ home }: { home: HomePage }) {
  const custom = typeof home.heroImage === 'object' && home.heroImage?.url ? home.heroImage : null
  const base = { alt: custom?.alt ?? 'A woman stretching her shoulder', fill: true, priority: true, fetchPriority: 'high' as const, sizes: '100vw', quality: 70 }
  const wide = getImageProps({ ...base, src: custom?.url ?? '/img/hero.webp' })
  const phone = getImageProps({ ...base, src: custom?.url ?? '/img/hero-m.webp' })

  return (
    <section id="hero" className={styles.hero} aria-labelledby="hero-title">
      <picture className={styles.picture}>
        <source media="(max-width: 799px)" srcSet={phone.props.srcSet} sizes="100vw" />
        {/* eslint-disable-next-line jsx-a11y/alt-text */}
        <img {...wide.props} className={styles.img} />
      </picture>
      <span className={styles.label}>Illustrative image</span>
      <div className={`wrap ${styles.content}`}>
        <h1 id="hero-title">{home.heroHeading}</h1>
        {home.heroSubheading && <p>{home.heroSubheading}</p>}
        <a className="btn" href="#book">
          Book an assessment
        </a>
      </div>
    </section>
  )
}
