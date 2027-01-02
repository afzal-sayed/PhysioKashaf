import type { CollectionConfig } from 'payload'

import { toEmbedUrl } from '../lib/video'
import { contentCollection, contentTeamOnly } from './content'

export const Videos: CollectionConfig = {
  slug: 'videos',
  admin: { hidden: contentTeamOnly, useAsTitle: 'title', description: 'YouTube videos and Instagram posts. Published ones appear on the Videos page and the home page, and can be added to your own pages.' },
  defaultSort: 'order',
  ...contentCollection('videos'),
  fields: [
    { name: 'title', type: 'text', required: true },
    {
      name: 'thumbnail',
      type: 'upload',
      relationTo: 'media',
      admin: { description: 'Optional. Shown first: the player loads only when a visitor taps it. Without a photo the site’s own pattern is shown.' },
    },
    {
      name: 'videoUrl',
      label: 'Link',
      type: 'text',
      required: true,
      validate: (value: string | null | undefined) =>
        Boolean(toEmbedUrl(value ?? '')) || 'Paste the link of one video or post, starting with https://. A link to a whole profile or playlist cannot be played.',
      admin: { description: 'Paste the link of a YouTube video or Short, or of a public Instagram reel or post. Add captions there first, so people who cannot hear it can follow.' },
    },
    { name: 'topic', type: 'text', index: true, admin: { description: 'Used for the filter on the videos page, e.g. Neck.' } },
    {
      name: 'description',
      type: 'textarea',
      maxLength: 500,
      admin: { description: 'Optional. One or two sentences for Google. Not shown on the page.' },
    },
    {
      name: 'publishedAt',
      type: 'date',
      admin: { description: 'Optional. When the video first went online. Left empty, the day it was added here is used.', position: 'sidebar' },
    },
    { name: 'order', type: 'number', required: true, defaultValue: 100 },
  ],
}
