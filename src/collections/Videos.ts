import type { CollectionConfig } from 'payload'

import { isStaff, publishedOrStaff } from '../access/isStaff'
import { revalidateCollection, revalidateCollectionDelete } from '../hooks/revalidate'

export const Videos: CollectionConfig = {
  slug: 'videos',
  admin: { useAsTitle: 'title' },
  access: { read: publishedOrStaff, create: isStaff, update: isStaff, delete: isStaff },
  versions: { drafts: true },
  defaultSort: 'order',
  hooks: {
    afterChange: [revalidateCollection('videos')],
    afterDelete: [revalidateCollectionDelete('videos')],
  },
  fields: [
    { name: 'title', type: 'text', required: true },
    {
      name: 'thumbnail',
      type: 'upload',
      relationTo: 'media',
      required: true,
      admin: { description: 'Shown first. The player loads only when a visitor taps it.' },
    },
    { name: 'videoUrl', type: 'text', required: true, admin: { description: 'Link to the video (https).' } },
    { name: 'topic', type: 'text', index: true, admin: { description: 'Used for the filter on the videos page, e.g. Neck.' } },
    { name: 'order', type: 'number', required: true, defaultValue: 100 },
  ],
}
