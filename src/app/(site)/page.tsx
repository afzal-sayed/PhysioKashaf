import { Reveal } from '@/components/motion/Reveal'
import { getPractice } from '@/lib/content'

export default async function HomePage() {
  const practice = await getPractice()

  return (
    <div className="wrap" style={{ paddingTop: 36 }}>
      <h1>
        {practice.name} Physiotherapy, {practice.city}
      </h1>
      <p>Placeholder home page. Content comes in later tasks.</p>
      <div
        aria-hidden="true"
        data-parallax="30"
        style={{ height: 120, borderRadius: 18, margin: '24px 0', background: 'linear-gradient(135deg, var(--ph1), var(--ph2))' }}
      />
      <Reveal as="section" className="block" id="services">
        <h2>Services</h2>
        <p>Placeholder. Services come from the admin in a later task.</p>
      </Reveal>
      <Reveal as="section" className="block" id="faq" delay={80}>
        <h2>Questions</h2>
        <p>Placeholder. The accordion arrives in Task 5.</p>
      </Reveal>
      <Reveal as="section" className="block" id="book" delay={80}>
        <h2>Book an assessment</h2>
        <p>The enquiry form arrives in a later task.</p>
      </Reveal>
    </div>
  )
}
