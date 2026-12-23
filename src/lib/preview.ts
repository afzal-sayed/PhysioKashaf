import type { Media } from '@/payload-types'

/** Address of a resized copy of a photo, for the preview that follows the cursor. */
export function previewUrl(image?: Media | number | string | null) {
  return image && typeof image === 'object' && image.url
    ? `/_next/image?url=${encodeURIComponent(image.url)}&w=640&q=70`
    : undefined
}
