import { Portfolio } from '@/components/home/Portfolio'
import { PageShell } from '@/components/PageShell'
import { getPortfolio, getPractice } from '@/lib/content'
import { pageMetadata, withCity } from '@/lib/seo'

export async function generateMetadata() {
  const p = await getPractice()
  return pageMetadata({
    practice: p,
    path: '/about',
    title: withCity('About your physiotherapist', p.city),
    description: `About ${p.name}: the physiotherapist, qualifications, registration and approach.`,
  })
}

export default async function AboutPage() {
  const [practice, portfolio] = await Promise.all([getPractice(), getPortfolio()])
  return (
    <PageShell title={`About ${practice.name}`} crumbs={[{ label: 'About' }]} lead={`Physiotherapy in ${practice.city}.`} word="about" wide>
      <Portfolio portfolio={portfolio} practice={practice} variant="full" />
      {practice.hours && practice.hours.length > 0 && (
        <>
          <h2>Clinic hours</h2>
          <ul>
            {practice.hours.map((h) => (
              <li key={h.id ?? `${h.days}-${h.time}`}>
                {h.days}: {h.time}
              </li>
            ))}
          </ul>
        </>
      )}
    </PageShell>
  )
}
