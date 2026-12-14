import type { Video } from '@/payload-types'

import type { RailVideo } from './VideoRail'

/** Keeps only videos whose thumbnail is a usable image and shapes them for the client rail. */
export function toRailVideos(videos: Video[]): RailVideo[] {
  return videos.flatMap((v) => {
    const t = v.thumbnail
    if (typeof t !== 'object' || !t.url || !t.width || !t.height) return []
    return [{ id: String(v.id), title: v.title, videoUrl: v.videoUrl, thumb: { url: t.url, width: t.width, height: t.height, alt: t.alt } }]
  })
}
