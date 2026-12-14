import Link from 'next/link'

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
        <nav aria-label="Footer" className={styles.links}>
          <Link href="/about">About</Link>
          <Link href="/blog">Blog</Link>
          <Link href="/media">Videos</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
        </nav>
        <p className={styles.small}>Information on this site is general and is not medical advice.</p>
      </div>
    </footer>
  )
}
