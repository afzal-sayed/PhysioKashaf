import type { CollectionConfig } from 'payload'

import { allow, hiddenExcept, ownerOnly } from '../access/roles'
import { revalidateCollection, revalidateCollectionDelete } from '../hooks/revalidate'

export const Media: CollectionConfig = {
  slug: 'media',
  admin: { hidden: hiddenExcept('owner', 'editor') },
  access: { read: () => true, create: allow('owner', 'editor'), update: ownerOnly, delete: ownerOnly },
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
  // Photos only: other files, such as web pages, could run code on this site when opened.
  upload: { mimeTypes: ['image/jpeg', 'image/png', 'image/webp', 'image/avif'] },
}
