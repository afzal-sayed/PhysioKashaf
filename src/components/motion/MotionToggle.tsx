'use client'

import { useMotion } from './MotionProvider'
import styles from './MotionToggle.module.css'

export function MotionToggle() {
  const { enabled, locked, toggle } = useMotion()
  return (
    <button
      type="button"
      className={styles.button}
      aria-pressed={enabled}
      disabled={locked}
      onClick={toggle}
      title={locked ? 'Motion is off because your device asks for reduced motion' : undefined}
    >
      <span className={styles.icon} aria-hidden="true" />
      <span className={styles.text}>Motion: {enabled ? 'on' : 'off'}</span>
    </button>
  )
}
