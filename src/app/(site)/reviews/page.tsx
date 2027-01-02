import { PageShell } from '@/components/PageShell'
import { ReviewForm } from '@/components/ReviewForm'
import { Reviews } from '@/components/Reviews'
import { getPractice, getReviews, getServices } from '@/lib/content'
import { pageMetadata, withCity } from '@/lib/seo'

import styles from './reviews.module.css'

export async function generateMetadata() {
  const practice = await getPractice()
  return pageMetadata({
    practice,
    path: '/reviews',
    title: withCity('Patient reviews', practice.city),
    description: `What patients say about ${practice.name}, and a form to write your own review.`,
  })
}

export default async function ReviewsPage() {
  const [practice, reviews, services] = await Promise.all([getPractice(), getReviews(), getServices()])
  return (
    <PageShell title="Reviews" word="your words" crumbs={[{ label: 'Reviews' }]} lead="Read what patients say, or tell others how it went for you." wide>
      <Reviews reviews={reviews} />
      <section id="write" className={styles.write} aria-labelledby="write-title">
        <h2 id="write-title">Write a review</h2>
        <p>We read every review before it appears, to check that it comes from a patient.</p>
        <ReviewForm practiceName={practice.name} services={services.map(({ id, title }) => ({ id, title }))} />
      </section>
    </PageShell>
  )
}
