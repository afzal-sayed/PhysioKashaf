'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'

import { Arc } from '@/components/Arc'
import { toEmbedUrl } from '@/lib/video'

import styles from './VideoRail.module.css'

export type RailVideo = {
  id: string
  title: string
  videoUrl: string
  /** Without one the measuring arc is drawn. */
  thumb: { url: string; width: number; height: number; alt: string } | null
  /** The site a social post is on. */
  from?: string
}

/** Shows a thumbnail per video. The player is created only after a tap. */
export function VideoRail({ videos, eager = 0, grid = false }: { videos: RailVideo[]; /** Rows that wrap, instead of one row to swipe. */ grid?: boolean; /** How many thumbnails are on screen when the page opens. */ eager?: number }) {
  const [playing, setPlaying] = useState<string | null>(null)
  const player = useRef<HTMLIFrameElement>(null)

  // The Play button disappears when the player opens: move the keyboard focus to the player.
  useEffect(() => {
    if (playing) player.current?.focus({ preventScroll: true })
  }, [playing])

  return (
    <div className={`${styles.rail} ${grid ? styles.grid : ''}`}>
      {videos.map((v, i) => {
        const embed = playing === v.id ? toEmbedUrl(v.videoUrl) : null
        return (
          <div key={v.id} className={styles.card} data-tilt={embed ? undefined : ''}>
            {embed ? (
              <iframe
                ref={player}
                className={styles.player}
                src={embed}
                title={v.title}
                allow="autoplay; encrypted-media; picture-in-picture"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
              />
            ) : (
              <button type="button" className={styles.play} data-cursor="Play" onClick={() => setPlaying(v.id)}>
                {v.thumb ? (
                  <Image
                    src={v.thumb.url}
                    alt=""
                    width={v.thumb.width}
                    height={v.thumb.height}
                    sizes="(min-width: 800px) 330px, 78vw"
                    className={styles.thumb}
                    loading={i < eager ? 'eager' : 'lazy'}
                  />
                ) : (
                  <Arc className={styles.pattern} ticks={25} value={0.7} />
                )}
                <span className={styles.icon} aria-hidden="true">
                  ▶
                </span>
                <span className={styles.title}>
                  <span className="sr-only">{v.from ? `Show the ${v.from} post: ` : 'Play video: '}</span>
                  {v.title}
                  {v.from && (
                    <span className={styles.from} aria-hidden="true">
                      {v.from}
                    </span>
                  )}
                </span>
              </button>
            )}
          </div>
        )
      })}
    </div>
  )
}
