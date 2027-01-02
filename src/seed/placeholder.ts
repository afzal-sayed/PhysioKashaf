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
      data: { title, thumbnail, videoUrl: 'https://example.com/placeholder-video', topic: ['Neck', 'Back', 'Knee'][i], order: (i + 1) * 10, _status: 'published' },
    })
  }

  // A draft that must never appear publicly (used by tests).
  const draftSlug = 'draft-service-placeholder'
  const draftService = await payload.find({ collection: 'services', where: { slug: { equals: draftSlug } }, limit: 1, draft: true })
  if (!draftService.docs[0]) {
    await payload.create({
      collection: 'services',
      data: { title: 'Draft service placeholder', slug: draftSlug, summary: 'Not published.', order: 900, _status: 'draft' },
    })
  }

  const category = async (title: string, slug: string, order: number) => {
    const found = await payload.find({ collection: 'categories', where: { slug: { equals: slug } }, limit: 1 })
    return found.docs[0] ?? (await payload.create({ collection: 'categories', data: { title, slug, order } }))
  }
  const exercises = (await category('Exercises at home', 'exercises-at-home', 10)).id
  const neck = (await payload.find({ collection: 'services', where: { slug: { equals: 'back-and-neck-pain' } }, limit: 1 })).docs[0]?.id

  const posts = [
    { slug: 'placeholder-first-post', title: 'Placeholder first post: easing a stiff neck', status: 'published' as const },
    { slug: 'placeholder-second-post', title: 'Placeholder second post: warming up before a run', status: 'published' as const },
    { slug: 'placeholder-draft-post', title: 'Placeholder draft post', status: 'draft' as const },
  ]
  for (const [i, post] of posts.entries()) {
    const found = await payload.find({ collection: 'posts', where: { slug: { equals: post.slug } }, limit: 1, draft: true })
    if (found.docs[0]) {
      // Placeholders made before categories existed get theirs.
      if (!found.docs[0].category) await payload.update({ collection: 'posts', id: found.docs[0].id, data: { category: exercises, service: i === 0 ? neck : undefined, _status: post.status } })
      continue
    }
    await payload.create({
      collection: 'posts',
      data: {
        title: post.title,
        slug: post.slug,
        excerpt: 'Placeholder article text. The owner replaces this with a reviewed article.',
        body: lexical('Placeholder paragraph one.', 'Placeholder paragraph two. General information only.'),
        author: '[Author name]',
        publishedAt: new Date(Date.UTC(2026, 11, 10 - i)).toISOString(),
        reviewedAt: new Date(Date.UTC(2026, 11, 12 - i)).toISOString(),
        sources: 'Placeholder source one\nPlaceholder source two',
        coverImage: i === 0 ? hands : undefined,
        category: exercises,
        service: i === 0 ? neck : undefined,
        _status: post.status,
      },
    })
  }

  const pageSlug = 'placeholder-page'
  const ownPage = await payload.find({ collection: 'pages', where: { slug: { equals: pageSlug } }, limit: 1, draft: true })
  if (!ownPage.docs[0]) {
    const shown = await payload.find({ collection: 'videos', sort: 'order', limit: 2, depth: 0 })
    await payload.create({
      collection: 'pages',
      data: {
        title: 'Placeholder page',
        slug: pageSlug,
        lead: 'Placeholder introduction for a page made in the admin.',
        parts: [
          { blockType: 'text', text: lexical('Placeholder paragraph one.', 'Placeholder paragraph two.') },
          { blockType: 'photo', photo: band, caption: 'Placeholder caption.' },
          { blockType: 'videos', heading: 'Placeholder videos', videos: shown.docs.map((v) => v.id) },
          { blockType: 'booking', label: 'Book an assessment' },
        ],
        _status: 'published',
      },
    })
  }

  // The doctor's portfolio. Every fact is a bracketed placeholder until the owner supplies real values.
  const portfolio = await payload.findGlobal({ slug: 'portfolio' })
  if (!portfolio.stats || portfolio.stats.length === 0) {
    await payload.updateGlobal({
      slug: 'portfolio',
      data: {
        intro: lexical(
          'Placeholder: a short, honest introduction to the physiotherapist, their approach to care and the kind of patients they see most.',
          'Placeholder: what a patient can expect from the first visit and how progress is reviewed.',
        ),
        stats: [
          { value: '[00]+', label: 'years of practice' },
          { value: '[0,000]', label: 'patients treated' },
          { value: '[00]', label: 'conditions treated' },
        ],
        qualifications: [
          { degree: '[Degree, for example BPT]', institution: '[University or college]', year: '[Year]' },
          { degree: '[Further qualification]', institution: '[Institution]', year: '[Year]' },
        ],
        specialties: [{ name: 'Back and neck pain' }, { name: 'Sports injuries' }, { name: 'Recovery after surgery' }],
        memberships: [{ name: '[Professional body or council]' }],
      },
    })
  }

  // Save the globals so they exist with their placeholder defaults.
  for (const slug of ['practice', 'home-page'] as const) await payload.updateGlobal({ slug, data: {} })
}
