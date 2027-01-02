import type { Review } from '@/payload-types'

import styles from './Reviews.module.css'

/** What patients say. Draws nothing until a review is published. */
export function Reviews({ reviews, title = 'What patients say' }: { reviews: Review[]; title?: string }) {
  if (reviews.length === 0) return null
  return (
    <section className={styles.reviews} aria-labelledby="reviews-title">
      <h2 id="reviews-title">{title}</h2>
      <ul>
        {reviews.map((r) => (
          <li key={r.id}>
            <figure>
              <blockquote>
                <p>{r.text}</p>
              </blockquote>
              <figcaption>
                <strong>{r.name}</strong>
                {r.service && typeof r.service === 'object' && <span>{r.service.title}</span>}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  )
}
