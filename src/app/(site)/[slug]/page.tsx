import { RichText } from '@payloadcms/richtext-lexical/react'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { Media } from '@/components/Media'
import { PageShell } from '@/components/PageShell'
import { toRailVideos } from '@/components/home/railVideos'
import { VideoRail } from '@/components/home/VideoRail'
import { BOOK_HREF } from '@/lib/contact'
import { getPage, getPractice } from '@/lib/content'
import { pageTitle } from '@/lib/format'
import { pagePath } from '@/lib/menu'
import { pageMetadata } from '@/lib/seo'
import type { Page } from '@/payload-types'

import styles from './page.module.css'

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props) {
  const [page, practice] = await Promise.all([getPage((await params).slug), getPractice()])
  if (!page) return { title: pageTitle('Page not found', practice.name) }
  return pageMetadata({
    practice,
    path: pagePath(page.slug),
    title: page.title,
    description: page.lead?.trim() || `${page.title} at ${practice.name}, ${practice.city}.`,
    seo: page.seo,
    image: page.image,
  })
}

function Part({ part }: { part: NonNullable<Page['parts']>[number] }) {
  switch (part.blockType) {
    case 'text':
      return (
        <div className={styles.text}>
          <RichText data={part.text} />
        </div>
      )
    case 'photo':
      return (
        <div className={styles.photo}>
          <Media resource={part.photo} sizes="(min-width: 960px) 900px, 92vw" />
          {part.caption && <p>{part.caption}</p>}
        </div>
      )
    case 'videos': {
      // A video that is not published arrives as a number only.
      const videos = toRailVideos(part.videos.filter((v) => typeof v === 'object'))
      if (videos.length === 0) return null
      return (
        <div>
          {part.heading && <h2>{part.heading}</h2>}
          <VideoRail videos={videos} />
        </div>
      )
    }
    case 'booking':
      return (
        <p>
          <Link className="btn" href={BOOK_HREF}>
            {part.label}
          </Link>
        </p>
      )
  }
}

/** A page the owner made in the admin. Any address that is not one of them is a 404. */
export default async function OwnPage({ params }: Props) {
  const page = await getPage((await params).slug)
  if (!page) notFound()
  return (
    <PageShell
      title={page.title}
      lead={page.lead}
      crumbs={[{ label: page.title }]}
      visual={page.image && <Media resource={page.image} priority sizes="(min-width: 860px) 45vw, 92vw" />}
      wide
    >
      <div className={styles.parts}>{page.parts?.map((part, i) => <Part key={part.id ?? i} part={part} />)}</div>
    </PageShell>
  )
}
