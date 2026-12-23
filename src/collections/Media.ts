import type { CollectionConfig } from 'payload'

import { isStaff } from '../access/isStaff'
import { revalidateCollection, revalidateCollectionDelete } from '../hooks/revalidate'

export const Media: CollectionConfig = {
  slug: 'media',
  access: { read: () => true, create: isStaff, update: isStaff, delete: isStaff },
  hooks: { afterChange: [revalidateCollection('media')], afterDelete: [revalidateCollectionDelete('media')] },
  fields: [
    { name: 'alt', type: 'text', required: true },
    {
      name: 'illustrative',
      type: 'checkbox',
      defaultValue: true,
      admin: { description: 'Shows the label "Illustrative image". Untick only for real photos with consent.' },
    },
  ],
  upload: true,
}
