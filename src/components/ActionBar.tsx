import Link from 'next/link'

import { BOOK_HREF, greeting, telHref, whatsappHref } from '@/lib/contact'

import styles from './ActionBar.module.css'

export function ActionBar({ phone, whatsapp, name }: { phone?: string | null; whatsapp?: string | null; name: string }) {
  return (
    <nav className={styles.bar} aria-label="Quick actions">
      <a className="btn" href={telHref(phone)}>
        Call
      </a>
      <a className={`btn ${styles.alt}`} href={whatsappHref(whatsapp, greeting(name))}>
        WhatsApp
      </a>
      <Link className="btn" href={BOOK_HREF}>
        Book
      </Link>
    </nav>
  )
}
