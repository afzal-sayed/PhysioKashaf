import type { CollectionConfig } from 'payload'

import { contentCollection, contentTeamOnly } from './content'

export const Faqs: CollectionConfig = {
  slug: 'faqs',
  admin: { hidden: contentTeamOnly, useAsTitle: 'question' },
  defaultSort: 'order',
  ...contentCollection('faqs'),
  fields: [
    { name: 'question', type: 'text', required: true },
    { name: 'answer', type: 'richText', required: true },
    { name: 'order', type: 'number', required: true, defaultValue: 100 },
  ],
}
