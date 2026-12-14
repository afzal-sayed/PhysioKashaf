import type { CollectionConfig } from 'payload'

import { isStaff, publishedOrStaff } from '../access/isStaff'
import { revalidateCollection, revalidateCollectionDelete } from '../hooks/revalidate'

export const Faqs: CollectionConfig = {
  slug: 'faqs',
  admin: { useAsTitle: 'question' },
  access: { read: publishedOrStaff, create: isStaff, update: isStaff, delete: isStaff },
  versions: { drafts: true },
  defaultSort: 'order',
  hooks: {
    afterChange: [revalidateCollection('faqs')],
    afterDelete: [revalidateCollectionDelete('faqs')],
  },
  fields: [
    { name: 'question', type: 'text', required: true },
    { name: 'answer', type: 'richText', required: true },
    { name: 'order', type: 'number', required: true, defaultValue: 100 },
  ],
}
