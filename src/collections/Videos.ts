import type { CollectionConfig } from 'payload'

import { contentCollection, contentTeamOnly } from './content'

export const Videos: CollectionConfig = {
  slug: 'videos',
  admin: { hidden: contentTeamOnly, useAsTitle: 'title' },
  defaultSort: 'order',
  ...contentCollection('videos'),
  fields: [
    { name: 'title', type: 'text', required: true },
    {
      name: 'thumbnail',
      type: 'upload',
      relationTo: 'media',
      required: true,
      admin: { description: 'Shown first. The player loads only when a visitor taps it.' },
    },
    { name: 'videoUrl', type: 'text', required: true, admin: { description: 'Link to the video (https). Add captions to the video on YouTube first, so people who cannot hear it can follow.' } },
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
