import { getPractice } from '@/lib/content'

export default async function HomePage() {
  const practice = await getPractice()

  return (
    <div className="wrap" style={{ paddingTop: 36 }}>
      <h1>
        {practice.name} Physiotherapy, {practice.city}
      </h1>
      <p>Placeholder home page. Content comes in later tasks.</p>
      <section id="book" style={{ marginTop: 32 }}>
        <h2>Book an assessment</h2>
        <p>The enquiry form arrives in a later task.</p>
      </section>
    </div>
  )
}
