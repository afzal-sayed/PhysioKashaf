import { getImageProps } from 'next/image'

import { Arc } from '@/components/Arc'
import type { HeroSlide } from '@/lib/heroSlides'

import styles from './LayeredHero.module.css'

/** "PhysioKashaf" becomes ["physio", "kashaf"] so phones can stack it; other text splits on its first space. */
function splitWord(word: string) {
  const parts = word.trim().split(/\s+/)
  if (parts.length > 1) return [parts[0], parts.slice(1).join(' ')]
  const camel = /^([A-Z][a-z]+)([A-Z].*)$/.exec(parts[0])
  return camel ? [camel[1], camel[2]] : [parts[0]]
}

/**
 * Banner in layers: glow, giant word, person, then text. The layers move at different speeds on
 * scroll. The heading is always visible; only the decorative word and the picture drift.
 */
export function LayeredHero({ slide, practiceName }: { slide: HeroSlide; practiceName: string }) {
  const custom = slide.layered?.cutout
  const words = splitWord(slide.layered?.word || practiceName)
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
      <div className={styles.word} data-fx="hero-word" aria-hidden="true">
        {words.map((w, i) => (
          <span key={i}>{w.toLowerCase()}</span>
        ))}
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
