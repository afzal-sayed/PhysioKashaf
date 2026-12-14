import Image from 'next/image'

import type { Media as MediaDoc } from '@/payload-types'

import styles from './Media.module.css'

type Props = {
  resource?: MediaDoc | number | string | null
  priority?: boolean
  illustrative?: boolean
  sizes?: string
  className?: string
}

/**
 * Renders a Payload media item with fixed dimensions so nothing shifts while it loads.
 * Renders nothing when there is no image, so a service without a photo is text only.
 */
export function Media({ resource, priority = false, illustrative, sizes, className }: Props) {
  if (!resource || typeof resource !== 'object' || !resource.url || !resource.width || !resource.height) {
    return null
  }

  return (
    <figure
      className={`${styles.frame} ${className ?? ''}`}
      style={{ aspectRatio: `${resource.width} / ${resource.height}` }}
    >
      <Image
        src={resource.url}
        alt={resource.alt}
        width={resource.width}
        height={resource.height}
        sizes={sizes ?? '(min-width: 800px) 50vw, 100vw'}
        priority={priority}
        className={styles.img}
      />
      {(illustrative ?? resource.illustrative ?? false) && <figcaption className={styles.label}>Illustrative image</figcaption>}
    </figure>
  )
}
