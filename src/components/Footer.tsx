import Link from 'next/link'

import { BOOK_HREF, greeting, telHref, whatsappHref } from '@/lib/contact'
import type { MenuLink } from '@/lib/menu'
import { socialLinks } from '@/lib/social'
import type { Practice } from '@/payload-types'

import styles from './Footer.module.css'

export function Footer({ practice, links }: { practice: Practice; links: MenuLink[] }) {
  const social = socialLinks(practice)
  return (
    <footer className={`dark ${styles.footer}`} id="contact">
      <div className={`wrap ${styles.grid}`}>
        <p className={styles.line}>Ready to move freely again?</p>
        <div className={styles.actions}>
          <Link className="btn" href={BOOK_HREF}>
            Book a visit
          </Link>
          <a href={telHref(practice.phone)}>Call</a>
          <a href={whatsappHref(practice.whatsapp, greeting(practice.name))}>WhatsApp</a>
        </div>
        <address className={styles.address}>
          <strong>{practice.name}</strong>
          {practice.address && <span>{practice.address}</span>}
          <span>Phone: {practice.phone}</span>
          {practice.registrationNumber && <span>Registration: {practice.registrationNumber}</span>}
        </address>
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
          {links.map(({ href, label }) => (
            <Link key={href} href={href}>
              {label}
            </Link>
          ))}
          {!links.some((l) => l.href === '/reviews') && <Link href="/reviews">Reviews</Link>}
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
        </nav>
        {social.length > 0 && (
          <nav aria-label="Social media" className={styles.social}>
            {social.map(({ href, label }) => (
              <a key={label} href={href} rel="me noopener">
                {label}
              </a>
            ))}
          </nav>
        )}
        <p className={styles.small}>Information on this site is general and is not medical advice.</p>
      </div>
      <span className={`giant ${styles.giant}`} aria-hidden="true">
        {practice.name.toLowerCase()}
      </span>
    </footer>
  )
}
