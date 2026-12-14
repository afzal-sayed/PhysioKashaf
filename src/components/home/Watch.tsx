import { Reveal } from '@/components/motion/Reveal'
import type { Video } from '@/payload-types'

import { VideoRail, type RailVideo } from './VideoRail'
import styles from './Watch.module.css'

export function Watch({ videos }: { videos: Video[] }) {
  const items: RailVideo[] = videos.flatMap((v) => {
    const t = v.thumbnail
    if (typeof t !== 'object' || !t.url || !t.width || !t.height) return []
    return [{ id: String(v.id), title: v.title, videoUrl: v.videoUrl, thumb: { url: t.url, width: t.width, height: t.height, alt: t.alt } }]
  })
  if (items.length === 0) return null

  return (
    <Reveal as="section" id="watch" className={styles.watch}>
      <div className="wrap">
        <h2>Watch and try</h2>
        <p>Short videos you can follow at home. Each player loads only when tapped.</p>
        <VideoRail videos={items} />
      </div>
    </Reveal>
  )
}
