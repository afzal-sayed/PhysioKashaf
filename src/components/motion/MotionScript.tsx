'use client'

import { motionInitScript } from '@/lib/motion'

/**
 * Sets the motion choice before the first paint. The server sends it as a real script, which the
 * browser runs once; in the browser it is marked as plain data, so React does not try to run it again.
 */
export function MotionScript() {
  return (
    <script
      type={typeof window === 'undefined' ? 'text/javascript' : 'text/plain'}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: motionInitScript }}
    />
  )
}
