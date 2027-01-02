import type { CollectionConfig } from 'payload'

import { ownerOnly } from '../access/roles'
import { revalidateCollection, revalidateCollectionDelete } from '../hooks/revalidate'
import { contentTeamOnly } from './content'

/** Topics for the blog. One appears on the site once a published article uses it. */
export const Categories: CollectionConfig = {
  slug: 'categories',
  admin: { hidden: contentTeamOnly, useAsTitle: 'title', defaultColumns: ['title', 'order'], description: 'Topics for blog articles.' },
  defaultSort: 'order',
  access: { read: () => true, create: ownerOnly, update: ownerOnly, delete: ownerOnly },
  hooks: { afterChange: [revalidateCollection('categories')], afterDelete: [revalidateCollectionDelete('categories')] },
  fields: [
    { name: 'title', type: 'text', required: true, maxLength: 40 },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      index: true,
      validate: (value: string | null | undefined) => /^[a-z0-9]+(-[a-z0-9]+)*$/.test(value ?? '') || 'Use small letters, numbers and single dashes, for example neck-pain.',
      admin: { description: 'The end of its web address, for example neck-pain.' },
    },
    { name: 'order', type: 'number', required: true, defaultValue: 100 },
  ],
}
