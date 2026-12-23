import Image from 'next/image'

import styles from './Illustration.module.css'

/** A bundled stock image. AI images keep the "Illustrative image" label until replaced by consented photos. */
export function Illustration({
  src,
  alt,
  className,
  sizes = '(min-width: 860px) 50vw, 90vw',
  position,
  parallax,
}: {
  src: string
  alt: string
  className?: string
  sizes?: string
  position?: string
  /** Pixels of scroll-linked drift; handled by the motion system and off when motion is off. */
  parallax?: number
}) {
  return (
    <figure className={`${styles.frame} ${className ?? ''}`} data-parallax={parallax} style={parallax ? ({ '--p': `${parallax}px` } as React.CSSProperties) : undefined}>
      <div className={styles.wipe} data-fx="wipe">
      <Image src={src} alt={alt} fill sizes={sizes} className={styles.img} style={{ objectPosition: position }} />
      </div>
      <figcaption className={styles.label}>Illustrative image</figcaption>
    </figure>
  )
}
