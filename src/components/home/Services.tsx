import { RichText } from '@payloadcms/richtext-lexical/react'

import { Accordion } from '@/components/Accordion'
import { Media } from '@/components/Media'
import { Reveal } from '@/components/motion/Reveal'
import { previewUrl } from '@/lib/preview'
import type { Service } from '@/payload-types'

import styles from './Services.module.css'

export function Services({ services }: { services: Service[] }) {
  if (services.length === 0) return null

  const items = services.map((s) => ({
    id: s.id.toString(),
    title: s.title,
    // A resized copy of the photo follows the cursor over the row.
    preview: previewUrl(s.image),
    content: (
      <div className={styles.row}>
        {/* A service without an image renders text only, with no empty box. */}
        {s.image && (
          <div style={{ viewTransitionName: `service-${s.slug}` }}>
            <Media resource={s.image} sizes="(min-width: 800px) 40vw, 90vw" />
          </div>
        )}
        <div>
          {s.body ? <RichText data={s.body} /> : <p>{s.summary}</p>}
          {/* A full page load on purpose: it lets the browser grow the photo into the next page. */}
          <a className={styles.more} href={`/services/${s.slug}`}>
            Full details<span className="sr-only"> about {s.title}</span>
            <span aria-hidden="true"> →</span>
          </a>
        </div>
      </div>
    ),
  }))

  return (
    <section id="services" className={`dark sheet ${styles.services}`}>
      <span className="giant" data-fx="side" aria-hidden="true">
        treatments
      </span>
      <Reveal className="wrap">
        <h2>How I can help</h2>
        <Accordion items={items} defaultOpenId={items[0].id} variant="rows" />
      </Reveal>
    </section>
  )
}
