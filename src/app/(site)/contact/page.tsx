import { EnquiryForm } from '@/components/EnquiryForm'
import { JsonLd } from '@/components/JsonLd'
import { PageShell } from '@/components/PageShell'
import { getPractice } from '@/lib/content'
import { greeting, telHref, whatsappHref } from '@/lib/contact'
import { mapsHref } from '@/lib/format'
import { socialLinks } from '@/lib/social'
import { clinicData, pageMetadata, withCity } from '@/lib/seo'

import styles from './contact.module.css'

export async function generateMetadata() {
  const p = await getPractice()
  return pageMetadata({
    practice: p,
    path: '/contact',
    title: withCity('Contact a physiotherapist', p.city),
    description: `Book an assessment, call, message or visit ${p.name} in ${p.city}.`,
  })
}

export default async function ContactPage() {
  const p = await getPractice()
  const social = socialLinks(p)
  return (
    <PageShell title="Let’s talk" word="contact" crumbs={[{ label: 'Contact' }]} lead={`${p.name}, ${p.city}`} wide>
      <div className={styles.grid}>
        <div className={styles.ways}>
          <a className={styles.way} href={telHref(p.phone)} data-tilt>
            <strong>Call</strong>
            <span>{p.phone}</span>
          </a>
          <a className={styles.way} href={whatsappHref(p.whatsapp, greeting(p.name))} data-tilt>
            <strong>WhatsApp</strong>
            <span>{p.whatsapp}</span>
          </a>
          <div className={`${styles.way} ${styles.visit}`}>
            <h2>Visit</h2>
            <p style={{ whiteSpace: 'pre-line' }}>{p.address}</p>
            <a href={mapsHref(p.address)} rel="noopener noreferrer" target="_blank">
              Open in Maps<span className="sr-only"> (opens in a new tab)</span>
            </a>
            {p.hours && p.hours.length > 0 && (
              <>
                <h2>Clinic hours</h2>
                <ul>
                  {p.hours.map((h) => (
                    <li key={h.id ?? `${h.days}-${h.time}`}>
                      {h.days}: {h.time}
                    </li>
                  ))}
                </ul>
              </>
            )}
            {social.length > 0 && (
              <>
                <h2>Follow us</h2>
                <p className={styles.social}>
                  {social.map(({ href, label }) => (
                    <a key={label} href={href} rel="me noopener">
                      {label}
                    </a>
                  ))}
                </p>
              </>
            )}
          </div>
        </div>
        <div className={styles.form} id="book">
          <h2>Book an assessment</h2>
          <p>Tell us what you need and we will contact you to arrange a time. You can ask a question here too.</p>
          <EnquiryForm practiceName={p.name} />
        </div>
      </div>
      <JsonLd data={clinicData(p)} />
    </PageShell>
  )
}
