'use client'

import { useEffect, useRef } from 'react'

import { useMotion } from './MotionProvider'

const PULL = 0.18
const TILT = 9

/**
 * One listener for every cursor effect, so cards and buttons stay plain HTML:
 *  .btn                   leans towards the cursor and ripples when pressed
 *  [data-tilt]            tilts in 3D with a moving highlight
 *  [data-cursor="Play"]   the cursor carries a label
 *  [data-preview="/url"]  the cursor carries a photo
 * Runs only when motion is on. Touch screens get the ripple alone.
 */
export function PointerEffects() {
  const { enabled } = useMotion()
  const badge = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const follower = badge.current
    if (!enabled || !follower) return
    const stop = new AbortController()
    const on = <K extends keyof DocumentEventMap>(type: K, fn: (e: DocumentEventMap[K]) => void) =>
      document.addEventListener(type, fn, { passive: true, signal: stop.signal })

    on('pointerdown', (e) => {
      const btn = (e.target as Element).closest?.<HTMLElement>('.btn')
      if (!btn) return
      const r = btn.getBoundingClientRect()
      const drop = document.createElement('span')
      drop.className = 'ripple'
      drop.setAttribute('aria-hidden', 'true')
      drop.style.left = `${e.clientX - r.left}px`
      drop.style.top = `${e.clientY - r.top}px`
      drop.addEventListener('animationend', () => drop.remove())
      btn.append(drop)
    })

    let leaning: HTMLElement | null = null
    let tilted: HTMLElement | null = null
    const relax = () => {
      leaning?.style.removeProperty('translate')
      leaning = null
    }
    const flatten = () => {
      for (const v of ['--tx', '--ty', '--gx', '--gy']) tilted?.style.removeProperty(v)
      tilted = null
    }

    if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
      let frame = 0
      on('pointermove', (e) => {
        cancelAnimationFrame(frame)
        frame = requestAnimationFrame(() => {
          const target = document.elementFromPoint(e.clientX, e.clientY)

          const btn = target?.closest<HTMLElement>('.btn') ?? null
          if (btn !== leaning) relax()
          if (btn) {
            leaning = btn
            const r = btn.getBoundingClientRect()
            btn.style.translate = `${((e.clientX - r.left - r.width / 2) * PULL).toFixed(1)}px ${((e.clientY - r.top - r.height / 2) * PULL).toFixed(1)}px`
          }

          const card = target?.closest<HTMLElement>('[data-tilt]') ?? null
          if (card !== tilted) flatten()
          if (card) {
            tilted = card
            const r = card.getBoundingClientRect()
            const x = (e.clientX - r.left) / r.width
            const y = (e.clientY - r.top) / r.height
            card.style.setProperty('--tx', `${((0.5 - y) * TILT).toFixed(2)}deg`)
            card.style.setProperty('--ty', `${((x - 0.5) * TILT).toFixed(2)}deg`)
            card.style.setProperty('--gx', `${(x * 100).toFixed(0)}%`)
            card.style.setProperty('--gy', `${(y * 100).toFixed(0)}%`)
          }

          const photo = target?.closest<HTMLElement>('[data-preview]')
          const label = target?.closest<HTMLElement>('[data-cursor]')
          follower.style.translate = `${e.clientX}px ${e.clientY}px`
          if (photo) {
            const url = `url("${photo.dataset.preview}")`
            if (follower.style.backgroundImage !== url) follower.style.backgroundImage = url
            follower.textContent = ''
            follower.dataset.show = 'photo'
          } else if (label) {
            follower.style.backgroundImage = ''
            follower.textContent = label.dataset.cursor ?? ''
            follower.dataset.show = 'label'
          } else {
            follower.dataset.show = 'none'
          }
        })
      })
      // Scrolling moves the page under a still cursor.
      on('scroll', () => {
        follower.dataset.show = 'none'
      })
      stop.signal.addEventListener('abort', () => cancelAnimationFrame(frame))
    }

    return () => {
      stop.abort()
      relax()
      flatten()
      follower.dataset.show = 'none'
    }
  }, [enabled])

  return <div ref={badge} className="cursor-follower" data-cursor-preview data-show="none" aria-hidden="true" />
}
