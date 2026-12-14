import type { CollectionConfig } from 'payload'

import { isStaff, publishedOrStaff } from '../access/isStaff'
import { revalidateCollection, revalidateCollectionDelete } from '../hooks/revalidate'

export const Services: CollectionConfig = {
  slug: 'services',
  admin: { useAsTitle: 'title', defaultColumns: ['title', 'order', '_status'] },
  access: { read: publishedOrStaff, create: isStaff, update: isStaff, delete: isStaff },
  versions: { drafts: true },
  defaultSort: 'order',
  hooks: {
    afterChange: [revalidateCollection('services')],
    afterDelete: [revalidateCollectionDelete('services')],
  },
  fields: [
    { name: 'title', type: 'text', required: true, maxLength: 120 },
    { name: 'slug', type: 'text', required: true, unique: true, index: true },
    { name: 'summary', type: 'textarea', required: true },
    { name: 'body', type: 'richText' },
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      admin: { description: 'Optional. Without an image the service shows as text only.' },
    },
    {
      name: 'whenToSeeDoctor',
      type: 'textarea',
      admin: { description: 'Optional. A general safety note is shown when left empty.' },
    },
    { name: 'order', type: 'number', required: true, defaultValue: 100, index: true },
  ],
}
