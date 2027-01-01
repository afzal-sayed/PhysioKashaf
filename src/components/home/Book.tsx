import { EnquiryForm } from '@/components/EnquiryForm'
import { Reveal } from '@/components/motion/Reveal'
import { greeting, telHref, whatsappHref } from '@/lib/contact'
import type { Practice } from '@/payload-types'

import styles from './Book.module.css'

/** The same form as on the contact page, for visitors who read to the end. */
export function Book({ practice }: { practice: Practice }) {
  return (
    <section id="book" className={`dark sheet ${styles.book}`}>
      <span aria-hidden="true" className={`${styles.blob} ${styles.blobA}`} data-parallax style={{ '--p': '60px' } as React.CSSProperties} />
      <span aria-hidden="true" className={`${styles.blob} ${styles.blobB}`} data-parallax style={{ '--p': '40px' } as React.CSSProperties} />
      <Reveal className={`wrap ${styles.split}`}>
        <div className={styles.glass}>
        <h2>Book an assessment</h2>
        <p>Send an enquiry and we will contact you to arrange a time, or call or message us.</p>
        <EnquiryForm practiceName={practice.name} />
        <div className={styles.actions}>
          <a className="btn" href={telHref(practice.phone)}>
            Call
          </a>
          <a className="btn" href={whatsappHref(practice.whatsapp, greeting(practice.name))}>
            WhatsApp
          </a>
        </div>
        </div>
        {/* Rendered once by scripts/render-spine.mjs; scrolling steps through its 24 views. */}
        <div className={styles.spine} data-fx="spine-window" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/img/spine.webp" alt="" width={320} height={12480} loading="lazy" decoding="async" data-fx="spine" />
        </div>
      </Reveal>
    </section>
  )
}
