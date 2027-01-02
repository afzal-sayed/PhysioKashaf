import { RichText } from '@payloadcms/richtext-lexical/react'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { Media } from '@/components/Media'
import { MoreLinks } from '@/components/MoreLinks'
import { PageShell } from '@/components/PageShell'
import { Reviews } from '@/components/Reviews'
import { BOOK_HREF, greeting, whatsappHref } from '@/lib/contact'
import { getPosts, getPractice, getReviews, getService, getServices } from '@/lib/content'
import { pageTitle } from '@/lib/format'
import { previewUrl } from '@/lib/preview'
import { postsAbout } from '@/lib/related'
import { contentPath, pageMetadata, withCity } from '@/lib/seo'

import styles from './service.module.css'

type Props = { params: Promise<{ slug: string }> }

const GENERAL_SAFETY =
  'Sudden weakness or numbness, severe pain after a fall, chest pain, fever with back pain, or loss of bladder or bowel control needs a doctor urgently.'

export async function generateMetadata({ params }: Props) {
  const { slug } = await params
  const [service, practice] = await Promise.all([getService(slug), getPractice()])
  if (!service) return { title: pageTitle('Service not found', practice.name) }
  return pageMetadata({
    practice,
    path: contentPath('services', service.slug),
    title: withCity(service.title, practice.city),
    description: service.summary,
    seo: service.seo,
    image: service.image,
  })
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params
  const [service, practice] = await Promise.all([getService(slug), getPractice()])
  if (!service) notFound()

  const whatsapp = whatsappHref(practice.whatsapp, greeting(practice.name, service.title))

  const [services, allPosts, allReviews] = await Promise.all([getServices(), getPosts(), getReviews()])
  const others = services.filter((s) => s.id !== service.id)
  const articles = postsAbout(service.id, allPosts)
  const reviews = allReviews.filter((r) => r.service && typeof r.service === 'object' && r.service.id === service.id).slice(0, 3)

  return (
    <PageShell
      title={service.title}
      lead={service.summary}
      word="treatment"
      crumbs={[{ label: 'Services', href: '/services' }, { label: service.title }]}
      visual={
        service.image && (
          <div style={{ viewTransitionName: `service-${service.slug}` }}>
            <Media resource={service.image} priority sizes="(min-width: 860px) 45vw, 92vw" />
          </div>
        )
      }
      wide
    >
      <div className={styles.grid}>
        <div className={styles.text}>{service.body ? <RichText data={service.body} /> : <p>{service.summary}</p>}</div>
        <aside className={styles.care} aria-labelledby="care-title">
          <h2 id="care-title">When to see a doctor</h2>
          <p>{service.whenToSeeDoctor || GENERAL_SAFETY}</p>
          <Link className="btn" href={BOOK_HREF}>
            Book an assessment
          </Link>
          {/* Left out while there is no WhatsApp number. */}
          {whatsapp.startsWith('https:') && (
            <a className={styles.ask} href={whatsapp}>
              Ask about this on WhatsApp
            </a>
          )}
        </aside>
      </div>
      <Reviews reviews={reviews} />
      <MoreLinks id="articles-title" title="Articles about this" items={articles.map((p) => ({ href: contentPath('blog', p.slug), label: p.title }))} />
      <MoreLinks id="more-title" title="Other ways I can help" items={others.map((o) => ({ href: contentPath('services', o.slug), label: o.title, preview: previewUrl(o.image) }))} />
    </PageShell>
  )
}
