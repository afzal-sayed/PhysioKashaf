import { PageShell } from '@/components/PageShell'
import { getPractice } from '@/lib/content'
import { pageMetadata } from '@/lib/seo'

export async function generateMetadata() {
  const p = await getPractice()
  return pageMetadata({
    practice: p,
    path: '/privacy',
    title: 'Privacy',
    description: 'How this website uses your information.',
  })
}

export default async function PrivacyPage() {
  const p = await getPractice()
  return (
    <PageShell title="Privacy" lead="What this website keeps about you, and what you can ask for." crumbs={[{ label: 'Privacy' }]}>
      <p role="note">
        <strong>Draft: to be reviewed by a lawyer before launch.</strong> Placeholder wording, not legal advice.
      </p>
      <h2>What we collect</h2>
      <p>
        If you send an enquiry we store your name, phone number, the area that hurts, if you choose one, the day and time you
        prefer, if you choose them, your message and your consent, with the time you sent it. We do not ask for medical history on this website.
      </p>
      <h2>Why we use it</h2>
      <p>To reply to your enquiry and arrange an appointment. We do not sell your information.</p>
      <h2>How long we keep it</h2>
      <p>[Retention period to be confirmed by the owner.]</p>
      <h2>Your choices</h2>
      <p>
        You can ask us to show, correct or delete what we hold about you. Contact {p.name} on {p.phone}.
      </p>
      <h2>Security</h2>
      <p>Enquiries are visible only to signed-in staff. We report any data breach as the law requires.</p>
    </PageShell>
  )
}
