import { Reveal } from '@/components/motion/Reveal'

import styles from './Statement.module.css'

export function Statement() {
  return (
    <Reveal as="section" id="band" className={styles.band}>
      <div className="wrap">
        <p>
          Getting you back to the movements your day depends on, with treatment in the clinic and practice at home.
        </p>
        <ul>
          <li>One-to-one sessions</li>
          <li>A written home plan</li>
          <li>Progress you can see</li>
        </ul>
      </div>
    </Reveal>
  )
}
