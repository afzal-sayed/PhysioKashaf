import type { Video } from '@/payload-types'

import type { RailVideo } from './VideoRail'

/** Shapes videos for the client rail. One without a usable picture gets the site's own pattern there. */
export function toRailVideos(videos: Video[]): RailVideo[] {
  return videos.map((v) => {
    const t = v.thumbnail
    const thumb = t && typeof t === 'object' && t.url && t.width && t.height ? { url: t.url, width: t.width, height: t.height, alt: t.alt } : null
    return { id: String(v.id), title: v.title, videoUrl: v.videoUrl, thumb }
  })
}
