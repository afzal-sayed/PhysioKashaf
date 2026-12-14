import { RichText } from '@payloadcms/richtext-lexical/react'

import { Accordion } from '@/components/Accordion'
import { Media } from '@/components/Media'
import { Reveal } from '@/components/motion/Reveal'
import type { Service } from '@/payload-types'

import styles from './Services.module.css'

export function Services({ services }: { services: Service[] }) {
  if (services.length === 0) return null

  const items = services.map((s) => ({
    id: s.id.toString(),
    title: s.title,
    content: (
      <div className={styles.row}>
        {/* A service without an image renders text only, with no empty box. */}
        <Media resource={s.image} sizes="(min-width: 800px) 40vw, 90vw" />
        <div>{s.body ? <RichText data={s.body} /> : <p>{s.summary}</p>}</div>
      </div>
    ),
  }))

  return (
    <Reveal as="section" id="services" className={styles.services}>
      <div className="wrap">
        <h2>How I can help</h2>
        <Accordion items={items} defaultOpenId={items[0].id} />
      </div>
    </Reveal>
  )
}
