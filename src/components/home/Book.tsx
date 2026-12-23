import { EnquiryForm } from '@/components/EnquiryForm'
import { Reveal } from '@/components/motion/Reveal'
import { telHref, whatsappHref } from '@/lib/contact'
import type { Practice } from '@/payload-types'

import styles from './Book.module.css'

/** Phase 1 has no online booking. Task 8 adds the enquiry form here. */
export function Book({ practice }: { practice: Practice }) {
  return (
    <Reveal as="section" id="book" className={styles.book}>
      <span aria-hidden="true" className={`${styles.blob} ${styles.blobA}`} data-parallax="60" data-parallax-min="800" />
      <span aria-hidden="true" className={`${styles.blob} ${styles.blobB}`} data-parallax="40" data-parallax-min="800" />
      <div className="wrap">
        <div className={styles.glass}>
        <h2>Book an assessment</h2>
        <p>Send an enquiry and we will contact you to arrange a time, or call or message us.</p>
        <EnquiryForm practiceName={practice.name} />
        <div className={styles.actions}>
          <a className="btn" href={telHref(practice.phone)}>
            Call
          </a>
          <a className="btn" href={whatsappHref(practice.whatsapp)}>
            WhatsApp
          </a>
        </div>
        </div>
      </div>
    </Reveal>
  )
}
