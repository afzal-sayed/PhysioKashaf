'use client'

import { useEffect, useRef } from 'react'

import { useMotion } from './MotionProvider'

/** Counts up to the number inside a text such as "12+" the first time it is seen. Placeholders stay as they are. */
export function CountUp({ text }: { text: string }) {
  const ref = useRef<HTMLElement>(null)
  const { enabled } = useMotion()

  useEffect(() => {
    const el = ref.current
    const match = /^(\D*)([\d,]+)(\D*)$/.exec(text)
    if (!el || !enabled || !match || text.startsWith('[')) return
    const goal = Number(match[2].replace(/,/g, ''))
    let frame = 0
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      const start = performance.now()
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / 1400)
        const n = Math.round(goal * (1 - (1 - t) ** 4))
        el.textContent = match[1] + (match[2].includes(',') ? n.toLocaleString('en-IN') : n) + match[3]
        if (t < 1) frame = requestAnimationFrame(tick)
        else el.textContent = text
      }
      frame = requestAnimationFrame(tick)
    })
    io.observe(el)
    return () => {
      io.disconnect()
      cancelAnimationFrame(frame)
      el.textContent = text
    }
  }, [enabled, text])

  return <strong ref={ref}>{text}</strong>
}
