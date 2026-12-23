import { Reveal } from '@/components/motion/Reveal'

import { RangeOfMotion } from './RangeOfMotion'
import styles from './RangeOfMotion.module.css'

export function Move() {
  return (
    <section id="move" className={`dark sheet ${styles.move}`}>
      <span className="giant" data-fx="side" aria-hidden="true">
        range of motion
      </span>
      <div className="wrap">
        <Reveal>
          <h2>How far can you go?</h2>
          <p>Drag the handle and see what each angle lets you do.</p>
        </Reveal>
        <RangeOfMotion />
      </div>
    </section>
  )
}
