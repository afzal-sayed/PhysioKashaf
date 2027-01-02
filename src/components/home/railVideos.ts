import { postSite } from '@/lib/social'
import type { Media, SocialPost, Video } from '@/payload-types'

import type { RailVideo } from './VideoRail'

/** A picture that can be used, or null: the site's own pattern is drawn then. */
const thumb = (t: Media | number | null | undefined) =>
  t && typeof t === 'object' && t.url && t.width && t.height ? { url: t.url, width: t.width, height: t.height, alt: t.alt } : null

/** Shapes videos for the client rail. */
export const toRailVideos = (videos: Video[]): RailVideo[] =>
  videos.map((v) => ({ id: String(v.id), title: v.title, videoUrl: v.videoUrl, thumb: thumb(v.thumbnail) }))

export const toRailPosts = (posts: SocialPost[]): RailVideo[] =>
  posts.map((p) => ({ id: `post-${p.id}`, title: p.title, videoUrl: p.url, thumb: thumb(p.image), from: postSite(p.url) ?? undefined }))
