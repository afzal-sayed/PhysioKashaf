import Link from 'next/link'

import { Fees } from '@/components/Fees'
import { Media } from '@/components/Media'
import { PageShell } from '@/components/PageShell'
import { BOOK_HREF } from '@/lib/contact'
import { getPractice, getServices } from '@/lib/content'
import { contentPath, pageMetadata, withCity } from '@/lib/seo'

import styles from './services.module.css'

export async function generateMetadata() {
  const practice = await getPractice()
  return pageMetadata({
    practice,
    path: '/services',
    title: withCity('Physiotherapy services', practice.city),
    description: `Conditions treated at ${practice.name}: what each one involves, how treatment works and when to see a doctor.`,
  })
}

export default async function ServicesPage() {
  const [services, practice] = await Promise.all([getServices(), getPractice()])
  return (
    <PageShell title="Services" word="treatments" crumbs={[{ label: 'Services' }]} lead="Find what is bothering you, and see how I can help." wide>
      {services.length === 0 ? (
        <p>Services will appear here.</p>
      ) : (
        <ul className={styles.list}>
          {services.map((s, i) => (
            <li key={s.id}>
              <div className={styles.text}>
                <h2>
                  <Link href={contentPath('services', s.slug)}>{s.title}</Link>
                </h2>
                <p>{s.summary}</p>
              </div>
              {/* A service without a photo is text only, with no empty box. */}
              {s.image && <Media resource={s.image} priority={i === 0} sizes="(min-width: 860px) 36vw, 92vw" />}
            </li>
          ))}
        </ul>
      )}
      <Fees fees={practice.fees} note={practice.feesNote} />
      <p className={styles.book}>
        <Link className="btn" href={BOOK_HREF}>
          Book an assessment
        </Link>
      </p>
    </PageShell>
  )
}
