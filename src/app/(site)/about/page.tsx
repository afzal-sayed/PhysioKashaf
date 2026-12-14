import { RichText } from '@payloadcms/richtext-lexical/react'
import Link from 'next/link'

import { Media } from '@/components/Media'
import { PageShell } from '@/components/PageShell'
import { getPractice } from '@/lib/content'
import { pageTitle } from '@/lib/format'

export async function generateMetadata() {
  const p = await getPractice()
  return { title: pageTitle('About', p.name), description: `About ${p.name}: qualifications, registration and approach.` }
}

export default async function AboutPage() {
  const p = await getPractice()
  return (
    <PageShell title={`About ${p.name}`} crumbs={[{ label: 'About' }]} lead={`Physiotherapy in ${p.city}.`}>
      <Media resource={p.aboutImage} sizes="(min-width: 800px) 600px, 100vw" />
      {p.about && <RichText data={p.about} />}
      <h2>Qualifications</h2>
      <p>{p.qualifications}</p>
      <h2>Registration</h2>
      <p>Registration number: {p.registrationNumber}</p>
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
      <p>
        <Link className="btn" href="/#book">
          Book an assessment
        </Link>
      </p>
    </PageShell>
  )
}
