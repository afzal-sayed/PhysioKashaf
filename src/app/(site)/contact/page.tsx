import { PageShell } from '@/components/PageShell'
import { getPractice } from '@/lib/content'
import { telHref, whatsappHref } from '@/lib/contact'
import { mapsHref, pageTitle } from '@/lib/format'

export async function generateMetadata() {
  const p = await getPractice()
  return { title: pageTitle('Contact', p.name), description: `Call, message or visit ${p.name} in ${p.city}.` }
}

export default async function ContactPage() {
  const p = await getPractice()
  return (
    <PageShell title="Contact" crumbs={[{ label: 'Contact' }]} lead={`${p.name}, ${p.city}`}>
      <p>
        <a className="btn" href={telHref(p.phone)}>
          Call {p.phone}
        </a>{' '}
        <a className="btn" href={whatsappHref(p.whatsapp)}>
          WhatsApp
        </a>
      </p>
      <h2>Address</h2>
      <p style={{ whiteSpace: 'pre-line' }}>{p.address}</p>
      <p>
        <a href={mapsHref(p.address)} rel="noopener noreferrer" target="_blank">
          Open in Maps
        </a>
      </p>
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
      <h2>Send a message</h2>
      <p>The online enquiry form is coming soon. Until then, please call or message on WhatsApp.</p>
    </PageShell>
  )
}
