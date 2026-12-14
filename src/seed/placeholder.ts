import path from 'path'
import type { Payload } from 'payload'

/**
 * Invented placeholder content so the site has something to show before the owner writes
 * real content. Safe to run many times. Never put real patient data in here.
 */
const lexical = (...paragraphs: string[]) => ({
  root: {
    type: 'root',
    format: '' as const,
    indent: 0,
    version: 1,
    direction: 'ltr' as const,
    children: paragraphs.map((text) => ({
      type: 'paragraph',
      format: '' as const,
      indent: 0,
      version: 1,
      direction: 'ltr' as const,
      children: [{ type: 'text', text, format: 0, detail: 0, mode: 'normal', style: '', version: 1 }],
    })),
  },
})

const img = (name: string) => path.resolve(process.cwd(), 'public', 'img', name)

async function media(payload: Payload, file: string, alt: string) {
  const found = await payload.find({ collection: 'media', where: { alt: { equals: alt } }, limit: 1 })
  if (found.docs[0]) return found.docs[0].id
  const doc = await payload.create({ collection: 'media', data: { alt }, filePath: img(file) })
  return doc.id
}

export async function seedPlaceholders(payload: Payload) {
  const shoulder = await media(payload, 'hero.webp', 'A woman doing an overhead stretch')
  const band = await media(payload, 'band.webp', 'An older woman exercising with a resistance band')
  const hands = await media(payload, 'hands.webp', 'A therapist supporting a shoulder during assessment')

  const services = [
    { title: 'Back and neck pain', summary: 'Back and neck pain placeholder: assessment of posture, movement and strength, with a plan for work and sleep.', image: undefined },
    { title: 'Sports injuries', summary: 'Sports injuries placeholder: staged return to running, lifting or play.', image: shoulder },
    { title: 'Recovery after surgery', summary: "Recovery after surgery placeholder: range and strength work, following your surgeon's guidance.", image: undefined },
    { title: 'Mobility for older adults', summary: 'Mobility placeholder: balance, walking and everyday tasks.', image: band },
  ]
  for (const [i, s] of services.entries()) {
    const slug = s.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
    const found = await payload.find({ collection: 'services', where: { slug: { equals: slug } }, limit: 1, draft: true })
    if (found.docs[0]) continue
    await payload.create({
      collection: 'services',
      data: { title: s.title, slug, summary: s.summary, body: lexical(s.summary), image: s.image, order: (i + 1) * 10, _status: 'published' },
    })
  }

  const faqs = [
    ["Do I need a doctor's referral?", 'Placeholder: state your own policy here.'],
    ['What should I wear?', 'Loose clothing that lets the painful area move and be seen. Placeholder text.'],
    ['How many sessions will I need?', 'It depends on what the assessment finds. We review the plan as you progress. Placeholder text.'],
  ]
  for (const [i, [question, answer]] of faqs.entries()) {
    const found = await payload.find({ collection: 'faqs', where: { question: { equals: question } }, limit: 1, draft: true })
    if (found.docs[0]) continue
    await payload.create({ collection: 'faqs', data: { question, answer: lexical(answer), order: (i + 1) * 10, _status: 'published' } })
  }

  const videos = [
    ['Desk neck stretches', hands],
    ['Lifting without straining your back', shoulder],
    ['Warming up your knees', band],
  ] as const
  for (const [i, [title, thumbnail]] of videos.entries()) {
    const found = await payload.find({ collection: 'videos', where: { title: { equals: title } }, limit: 1, draft: true })
    if (found.docs[0]) continue
    await payload.create({
      collection: 'videos',
      data: { title, thumbnail, videoUrl: 'https://example.com/placeholder-video', order: (i + 1) * 10, _status: 'published' },
    })
  }

  // Touch the globals so they exist with their placeholder defaults.
  await payload.updateGlobal({ slug: 'practice', data: {} })
  const home = await payload.findGlobal({ slug: 'home-page' })
  const stale = home.heroHeading === '[Hero heading]' || home.heroSubheading === '[Hero subheading]'
  await payload.updateGlobal({
    slug: 'home-page',
    data: stale
      ? {
          heroHeading: 'Move freely again.',
          heroSubheading: 'One-to-one physiotherapy in [City], built around what you want to get back to.',
        }
      : {},
  })
}
