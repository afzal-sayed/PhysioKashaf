'use client'

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'

import { prefersReducedMotion, readEnabled, saveEnabled, startScrollEffects } from '@/lib/motion'

type MotionState = { enabled: boolean; locked: boolean; toggle: () => void }

const MotionContext = createContext<MotionState>({ enabled: true, locked: false, toggle: () => {} })

export const useMotion = () => useContext(MotionContext)

export function MotionProvider({ children }: { children: React.ReactNode }) {
  const [enabled, setEnabled] = useState(true)
  const [locked, setLocked] = useState(false)

  // Sync with the saved choice and the system setting once the page is interactive.
  useEffect(() => {
    const mq = matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => {
      setLocked(prefersReducedMotion())
      setEnabled(readEnabled())
    }
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  useEffect(() => {
    document.documentElement.dataset.motion = enabled ? 'on' : 'off'
    return enabled ? startScrollEffects() : undefined
  }, [enabled])

  const toggle = useCallback(() => {
    if (locked) return
    setEnabled((prev) => {
      saveEnabled(!prev)
      return !prev
    })
  }, [locked])

  const value = useMemo(() => ({ enabled, locked, toggle }), [enabled, locked, toggle])
  return <MotionContext.Provider value={value}>{children}</MotionContext.Provider>
}
