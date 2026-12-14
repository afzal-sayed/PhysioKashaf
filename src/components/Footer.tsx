import type { Practice } from '@/payload-types'

import styles from './Footer.module.css'

export function Footer({ practice }: { practice: Practice }) {
  return (
    <footer className={styles.footer} id="contact">
      <div className="wrap">
        <p className={styles.name}>{practice.name}</p>
        {practice.address && <p className={styles.line}>{practice.address}</p>}
        <p className={styles.line}>Phone: {practice.phone}</p>
        {practice.registrationNumber && <p className={styles.line}>Registration: {practice.registrationNumber}</p>}
        {practice.hours && practice.hours.length > 0 && (
          <ul className={styles.hours}>
            {practice.hours.map((h) => (
              <li key={h.id ?? `${h.days}-${h.time}`}>
                {h.days}: {h.time}
              </li>
            ))}
          </ul>
        )}
        <p className={styles.small}>Information on this site is general and is not medical advice.</p>
      </div>
    </footer>
  )
}
