'use client'

import { usePathname } from 'next/navigation'
import { useEffect } from 'react'

/** Tells the site that a page was opened: its address and nothing else. Respects "do not track". */
export function CountVisit() {
  const path = usePathname()
  useEffect(() => {
    const nav = navigator as Navigator & { globalPrivacyControl?: boolean }
    if (nav.globalPrivacyControl || nav.doNotTrack === '1') return
    nav.sendBeacon?.('/visit', path)
  }, [path])
  return null
}
