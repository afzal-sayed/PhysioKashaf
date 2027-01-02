import type { CollectionConfig } from 'payload'

import { contentCollection, contentTeamOnly } from './content'
import { seoField } from './seoField'

export const Posts: CollectionConfig = {
  slug: 'posts',
  admin: { hidden: contentTeamOnly, useAsTitle: 'title', defaultColumns: ['title', 'category', 'publishedAt', '_status'] },
  defaultSort: '-publishedAt',
  ...contentCollection('posts'),
  fields: [
    { name: 'title', type: 'text', required: true },
    { name: 'slug', type: 'text', required: true, unique: true, index: true },
    { name: 'excerpt', type: 'textarea', required: true },
    { name: 'body', type: 'richText' },
    { name: 'coverImage', type: 'upload', relationTo: 'media' },
    { name: 'category', type: 'relationship', relationTo: 'categories', admin: { position: 'sidebar', description: 'Visitors can filter the blog by it.' } },
    { name: 'service', label: 'Matching service', type: 'relationship', relationTo: 'services', admin: { position: 'sidebar', description: 'Optional. The article and that service then link to each other.' } },
    { name: 'publishedAt', type: 'date', admin: { position: 'sidebar' } },
    {
      name: 'author',
      type: 'text',
      required: true,
      defaultValue: '[Author name]',
      admin: { description: 'Shown on every article. Health articles need a named author.' },
    },
    { name: 'reviewedAt', type: 'date', admin: { description: 'When the content was last checked.', position: 'sidebar' } },
    { name: 'sources', type: 'textarea', admin: { description: 'One source per line.' } },
    seoField,
  ],
}
