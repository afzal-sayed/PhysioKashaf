import Link from 'next/link'

import type { Review } from '@/payload-types'

import styles from './Reviews.module.css'

/** What patients say. Without reviews it draws nothing, unless it also invites visitors to write one. */
export function Reviews({ reviews, title = 'What patients say', invite = false }: { reviews: Review[]; title?: string; invite?: boolean }) {
  if (reviews.length === 0 && !invite) return null
  return (
    <section className={styles.reviews} aria-labelledby="reviews-title">
      <h2 id="reviews-title">{title}</h2>
      {reviews.length > 0 && (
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
      )}
      {invite && (
        <div className={styles.invite}>
          <p>Have you been treated here? Your words can help someone decide.</p>
          <Link className="btn" href="/reviews#write">
            Write a review
          </Link>
        </div>
      )}
    </section>
  )
}
