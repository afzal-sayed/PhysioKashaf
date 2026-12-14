import { Reveal } from '@/components/motion/Reveal'
import { telHref, whatsappHref } from '@/lib/contact'
import type { Practice } from '@/payload-types'

import styles from './Book.module.css'

/** Phase 1 has no online booking. Task 8 adds the enquiry form here. */
export function Book({ practice }: { practice: Practice }) {
  return (
    <Reveal as="section" id="book" className={styles.book}>
      <div className="wrap">
        <h2>Book an assessment</h2>
        <p>Call or message to arrange a time. Online enquiries are coming soon.</p>
        <div className={styles.actions}>
          <a className="btn" href={telHref(practice.phone)}>
            Call
          </a>
          <a className="btn" href={whatsappHref(practice.whatsapp)}>
            WhatsApp
          </a>
        </div>
      </div>
    </Reveal>
  )
}
