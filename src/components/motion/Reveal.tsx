'use client'

import { useEffect, useRef, type ElementType, type ReactNode } from 'react'

import { useMotion } from './MotionProvider'

type Props = {
  as?: ElementType
  id?: string
  delay?: number
  className?: string
  children: ReactNode
}

/**
 * Fades content up as it scrolls into view.
 * It renders fully visible. Only after the page is interactive, and only for content that
 * starts below the fold, does it hide the element and reveal it again, so the page is never
 * blank without JavaScript and above-the-fold content is never hidden.
 */
export function Reveal({ as: Tag = 'div', id, delay = 0, className, children }: Props) {
  const ref = useRef<HTMLElement | null>(null)
  const { enabled } = useMotion()

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (!enabled || typeof IntersectionObserver === 'undefined') {
      el.dataset.reveal = 'shown'
      return
    }
    if (el.getBoundingClientRect().top < window.innerHeight) {
      el.dataset.reveal = 'shown'
      return
    }
    el.dataset.reveal = 'hidden'
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          el.dataset.reveal = 'shown'
          io.disconnect()
        }
      },
      { rootMargin: '0px 0px -8% 0px' },
    )
    io.observe(el)
    return () => {
      io.disconnect()
      el.dataset.reveal = 'shown'
    }
  }, [enabled])

  return (
    <Tag
      ref={ref}
      id={id}
      data-reveal="shown"
      className={className}
      style={delay ? ({ '--d': `${delay}ms` } as React.CSSProperties) : undefined}
    >
      {children}
    </Tag>
  )
}
