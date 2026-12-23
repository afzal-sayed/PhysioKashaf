import { Reveal } from '@/components/motion/Reveal'
import type { Video } from '@/payload-types'

import { VideoRail } from './VideoRail'
import { toRailVideos } from './railVideos'

export function Watch({ videos }: { videos: Video[] }) {
  const items = toRailVideos(videos)
  if (items.length === 0) return null

  return (
    <section id="watch" className="sheet">
      <Reveal className="wrap">
        <h2>Watch and try</h2>
        <p>Short videos you can follow at home. Each player loads only when tapped.</p>
        <VideoRail videos={items} />
      </Reveal>
    </section>
  )
}
