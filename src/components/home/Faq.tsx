import { RichText } from '@payloadcms/richtext-lexical/react'

import { Accordion } from '@/components/Accordion'
import { Reveal } from '@/components/motion/Reveal'
import type { Faq as FaqDoc } from '@/payload-types'

export function Faq({ faqs }: { faqs: FaqDoc[] }) {
  if (faqs.length === 0) return null
  const items = faqs.map((f) => ({ id: String(f.id), title: f.question, content: <RichText data={f.answer} /> }))

  return (
    <Reveal as="section" id="faq" className="block">
      <div className="wrap">
        <h2>Before you book</h2>
        <Accordion items={items} />
      </div>
    </Reveal>
  )
}
