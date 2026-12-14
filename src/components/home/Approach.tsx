import { Illustration } from '@/components/Illustration'
import { Reveal } from '@/components/motion/Reveal'

import styles from './Approach.module.css'

export function Approach() {
  return (
    <Reveal as="section" id="approach" className={styles.approach}>
      <div className={`wrap ${styles.two}`}>
        <div className={styles.layer}>
          <Illustration
            src="/img/hands.webp"
            alt="A therapist supporting a shoulder during assessment"
            className={styles.first}
            sizes="(min-width: 860px) 30vw, 60vw"
          />
          <Illustration
            src="/img/band.webp"
            alt="An older woman doing a seated leg exercise with a band"
            className={styles.second}
            sizes="(min-width: 860px) 30vw, 60vw"
            position="40% 50%"
            parallax={18}
          />
        </div>
        <div>
          <h2>Treat the cause, then build strength</h2>
          <p>
            We start by finding which movements hurt and why. Then we combine hands-on care with exercises you can keep
            up.
          </p>
          <a className="btn" href="#visit">
            See your first visit
          </a>
        </div>
      </div>
    </Reveal>
  )
}
