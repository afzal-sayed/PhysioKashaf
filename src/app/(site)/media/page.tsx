import Link from 'next/link'

import { JsonLd } from '@/components/JsonLd'
import { PageShell } from '@/components/PageShell'
import { VideoRail } from '@/components/home/VideoRail'
import { toRailVideos } from '@/components/home/railVideos'
import { getPractice, getVideos } from '@/lib/content'
import { pageMetadata, videoData } from '@/lib/seo'

import styles from './media.module.css'

type Props = { searchParams: Promise<{ topic?: string | string[] }> }

export async function generateMetadata() {
  const p = await getPractice()
  return pageMetadata({
    practice: p,
    path: '/media',
    title: 'Videos',
    description: 'Short physiotherapy videos you can follow at home.',
  })
}

export default async function MediaPage({ searchParams }: Props) {
  const { topic: rawTopic } = await searchParams
  const topic = Array.isArray(rawTopic) ? rawTopic[0] : rawTopic
  const videos = await getVideos()
  const topics = [...new Set(videos.map((v) => v.topic).filter((t): t is string => Boolean(t)))]
  const shown = toRailVideos(topic ? videos.filter((v) => v.topic === topic) : videos)

  return (
    <PageShell title="Videos" crumbs={[{ label: 'Videos' }]} lead="Short videos you can follow at home. Each player loads only when you tap it." word="watch" wide>
      {topics.length > 0 && (
        <nav aria-label="Filter by topic" className={`strip ${styles.filters}`}>
          <Link href="/media" aria-current={!topic ? 'true' : undefined}>
            All
          </Link>
          {topics.map((t) => (
            <Link key={t} href={`/media?topic=${encodeURIComponent(t)}`} aria-current={topic === t ? 'true' : undefined}>
              {t}
            </Link>
          ))}
        </nav>
      )}
      {shown.length === 0 ? <p>No videos yet.</p> : <VideoRail videos={shown} eager={3} />}
      {videos.map((v) => {
        const data = videoData(v)
        return data && <JsonLd key={v.id} data={data} />
      })}
    </PageShell>
  )
}
