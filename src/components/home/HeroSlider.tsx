'use client'

import { Children, useCallback, useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from 'react'

import { useMotion } from '@/components/motion/MotionProvider'

import styles from './Hero.module.css'

/**
 * A scroll-snap slider. It already swipes and scrolls without JavaScript; the buttons are added
 * once the page is interactive. It never advances by itself.
 */
export function HeroSlider({ children }: { children: ReactNode }) {
  const slides = Children.toArray(children)
  const count = slides.length
  const track = useRef<HTMLDivElement>(null)
  const [index, setIndex] = useState(0)
  const { enabled } = useMotion()
  const ready = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  )

  const goTo = useCallback(
    (i: number) => {
      const el = track.current
      if (!el) return
      const next = Math.max(0, Math.min(count - 1, i))
      el.scrollTo({ left: next * el.clientWidth, behavior: enabled ? 'smooth' : 'auto' })
      setIndex(next)
    },
    [count, enabled],
  )

  // Keep the buttons and dots in step when the visitor swipes.
  useEffect(() => {
    const el = track.current
    if (!el) return
    let frame = 0
    const onScroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => setIndex(Math.round(el.scrollLeft / Math.max(1, el.clientWidth))))
    }
    el.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      el.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <>
      <div ref={track} className={styles.track} tabIndex={-1}>
        {slides.map((slide, i) => (
          <div
            key={i}
            className={styles.item}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${count}`}
            inert={ready && i !== index}
          >
            {slide}
          </div>
        ))}
      </div>
      {ready && (
        <div className={styles.controls}>
          <button type="button" className={styles.arrow} aria-label="Previous slide" disabled={index === 0} onClick={() => goTo(index - 1)}>
            <span aria-hidden="true">‹</span>
          </button>
          <div className={styles.dots}>
            {slides.map((_, i) => (
              <button
                key={i}
                type="button"
                className={styles.dot}
                aria-label={`Go to slide ${i + 1}`}
                aria-current={i === index ? 'true' : undefined}
                onClick={() => goTo(i)}
              />
            ))}
          </div>
          <button type="button" className={styles.arrow} aria-label="Next slide" disabled={index === count - 1} onClick={() => goTo(index + 1)}>
            <span aria-hidden="true">›</span>
          </button>
        </div>
      )}
    </>
  )
}
