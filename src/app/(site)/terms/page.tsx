import { PageShell } from '@/components/PageShell'
import { getPractice } from '@/lib/content'
import { pageMetadata } from '@/lib/seo'

export async function generateMetadata() {
  const p = await getPractice()
  return pageMetadata({
    practice: p,
    path: '/terms',
    title: 'Terms',
    description: 'Terms of use and cancellation policy.',
  })
}

export default function TermsPage() {
  return (
    <PageShell title="Terms" lead="Using this website, and changing an appointment." crumbs={[{ label: 'Terms' }]}>
      <p role="note">
        <strong>Draft: to be reviewed by a lawyer before launch.</strong> Placeholder wording, not legal advice.
      </p>
      <h2>Use of this website</h2>
      <p>The information here is general and is not medical advice. It does not replace an assessment by a qualified professional.</p>
      <h2>Cancellation</h2>
      <p>[Cancellation and rescheduling policy to be confirmed by the owner.]</p>
      <h2>Emergencies</h2>
      <p>For an emergency, go to the nearest hospital or call your local emergency number.</p>
    </PageShell>
  )
}
