import { Arc } from '@/components/Arc'

import styles from './FirstVisit.module.css'

const steps = [
  ['We talk', 'Your pain, your day, and what you want to get back to doing.'],
  ['We measure', 'Movement, strength and the activities that hurt.'],
  ['You get a plan', 'Treatment in the clinic and a few exercises for home.'],
]

/** On wide screens the section holds still while the needle sweeps and each step lights up. */
export function FirstVisit() {
  return (
    <section id="visit" className={`sheet ${styles.visit}`} data-fx="visit">
      <div className={styles.stage} data-fx="visit-stage">
        <div className={`wrap ${styles.grid}`}>
          <h2>What happens at your first visit</h2>
          <Arc className={styles.arc} ticks={37} needleFx="visit-needle" />
          <ol>
            {steps.map(([title, text], i) => (
              <li key={title} data-fx="visit-step" style={{ '--at': (i * 0.42 + 0.1).toFixed(2) } as React.CSSProperties}>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
