import { getImageProps } from 'next/image'

import { Arc } from '@/components/Arc'
import type { HeroSlide } from '@/lib/heroSlides'

import styles from './LayeredHero.module.css'

/**
 * Banner in layers: glow, giant brand word, person, then text. The word is never covered. The layers move at different speeds on
 * scroll. The heading is always visible; only the decorative word and the picture drift.
 */
export function LayeredHero({ slide, practiceName }: { slide: HeroSlide; practiceName: string }) {
  const custom = slide.layered?.cutout
  const word = (slide.layered?.word || practiceName).toLowerCase()
  const { props } = getImageProps({
    alt: custom?.alt ?? 'A woman stretching her shoulder with one arm overhead',
    src: custom?.url ?? '/img/hero-cutout.webp',
    width: 550,
    height: 1024,
    sizes: '(max-width: 799px) 100vw, 48vw',
    quality: 75,
    priority: true,
    fetchPriority: 'high',
  })

  return (
    <div className={`dark ${styles.stage}`}>
      {/* Sized from its length so the whole word stays clear of the person. */}
      <div className={styles.word} style={{ '--len': word.length } as React.CSSProperties} data-fx="hero-word" aria-hidden="true">
        <span>{word}</span>
        {/* The same word in the brand colour, fading in over the white one on scroll. */}
        <span className={styles.tint} data-fx="hero-tint">
          {word}
        </span>
      </div>
      <Arc className={styles.arc} ticks={37} value={0.92} />
      <div className={styles.person} data-fx="hero-person">
        {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
        <img {...props} />
      </div>
      <span className={styles.label}>{(custom?.illustrative ?? true) && 'Illustrative image'}</span>
      <div className={`wrap ${styles.copy}`}>
        <h1 id="hero-title">{slide.heading}</h1>
        {slide.subheading && <p>{slide.subheading}</p>}
        <a className="btn" href={slide.cta.href}>
          {slide.cta.label}
        </a>
      </div>
    </div>
  )
}
