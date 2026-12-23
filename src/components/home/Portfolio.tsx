import { RichText } from '@payloadcms/richtext-lexical/react'
import Link from 'next/link'

import { Media } from '@/components/Media'
import { CountUp } from '@/components/motion/CountUp'
import { Reveal } from '@/components/motion/Reveal'
import { BOOK_HREF } from '@/lib/contact'
import type { Portfolio as PortfolioDoc, Practice } from '@/payload-types'

import styles from './Portfolio.module.css'

/**
 * The doctor's portfolio. `summary` is the home page card; `full` adds qualifications and memberships
 * for the About page. Placeholders stay in square brackets until the owner supplies real details.
 */
export function Portfolio({
  portfolio,
  practice,
  variant = 'summary',
}: {
  portfolio: PortfolioDoc
  practice: Practice
  variant?: 'summary' | 'full'
}) {
  const full = variant === 'full'
  // The name in giant type behind the portrait, once there is a real one.
  const giant = portfolio.doctorName.startsWith('[') ? 'your physio' : portfolio.doctorName.toLowerCase()
  const photo = typeof portfolio.photo === 'object' && portfolio.photo?.url ? portfolio.photo : null

  return (
    <section id={full ? 'doctor' : 'portfolio'} className={full ? styles.full : `sheet ${styles.portfolio}`}>
      {!full && (
        <span className={`giant ${styles.giant}`} data-fx="side" aria-hidden="true">
          {giant}
        </span>
      )}
      <Reveal className={full ? styles.grid : `wrap ${styles.grid}`}>
        <div className={styles.photoCol} data-parallax>
          <div className={styles.photoCard} data-tilt>
            {photo ? (
              <Media resource={portfolio.photo} sizes="(min-width: 860px) 380px, 80vw" />
            ) : (
              <svg className={styles.avatar} viewBox="0 0 120 120" role="img" aria-label="Photo to be added">
                <circle cx="60" cy="44" r="22" fill="currentColor" opacity="0.5" />
                <path d="M16 112c4-26 22-40 44-40s40 14 44 40" fill="currentColor" opacity="0.35" />
              </svg>
            )}
            <p className={styles.badge}>Registration: {practice.registrationNumber}</p>
          </div>
        </div>

        <div className={styles.text}>
          <p className={styles.kicker}>Meet your physiotherapist</p>
          <h2 className={styles.name}>{portfolio.doctorName}</h2>
          <p className={styles.title}>{portfolio.title}</p>

          {portfolio.stats && portfolio.stats.length > 0 && (
            <ul className={styles.stats} aria-label="Highlights">
              {portfolio.stats.map((s) => (
                <li key={s.id ?? s.label} data-stat data-tilt>
                  <CountUp text={s.value} />
                  <span>{s.label}</span>
                </li>
              ))}
            </ul>
          )}

          {portfolio.intro && (
            <div className={styles.intro}>
              <RichText data={portfolio.intro} />
            </div>
          )}

          {portfolio.specialties && portfolio.specialties.length > 0 && (
            <>
              <h3 className={styles.sub}>Areas of focus</h3>
              <ul className={styles.chips}>
                {portfolio.specialties.map((s) => (
                  <li key={s.id ?? s.name}>{s.name}</li>
                ))}
              </ul>
            </>
          )}

          {full && portfolio.qualifications && portfolio.qualifications.length > 0 && (
            <>
              <h3 className={styles.sub}>Qualifications</h3>
              <ul className={styles.list}>
                {portfolio.qualifications.map((q) => (
                  <li key={q.id ?? q.degree}>
                    <strong>{q.degree}</strong>
                    {(q.institution || q.year) && (
                      <span>
                        {' '}
                        {[q.institution, q.year].filter(Boolean).join(', ')}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </>
          )}

          {full && portfolio.memberships && portfolio.memberships.length > 0 && (
            <>
              <h3 className={styles.sub}>Memberships</h3>
              <ul className={styles.list}>
                {portfolio.memberships.map((m) => (
                  <li key={m.id ?? m.name}>{m.name}</li>
                ))}
              </ul>
            </>
          )}

          <p className={styles.actions}>
            {full ? (
              <Link className="btn" href={BOOK_HREF}>
                Book an assessment
              </Link>
            ) : (
              <Link className="btn" href="/about">
                Read the full profile
              </Link>
            )}
          </p>
        </div>
      </Reveal>
    </section>
  )
}
