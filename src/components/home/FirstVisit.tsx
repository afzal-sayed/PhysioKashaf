import { Reveal } from '@/components/motion/Reveal'

import styles from './FirstVisit.module.css'

const steps = [
  ['We talk', 'Your pain, your day, and what you want to get back to doing.'],
  ['We measure', 'Movement, strength and the activities that hurt.'],
  ['You get a plan', 'Treatment in the clinic and a few exercises for home.'],
]

export function FirstVisit() {
  return (
    <Reveal as="section" id="visit" className={styles.visit}>
      <div className="wrap">
        <h2>What happens at your first visit</h2>
        <ol>
          {steps.map(([title, text]) => (
            <li key={title}>
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Reveal>
  )
}
