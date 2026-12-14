import type { GlobalConfig } from 'payload'

import { isStaff } from '../access/isStaff'
import { revalidateGlobal } from '../hooks/revalidate'

export const HomePage: GlobalConfig = {
  slug: 'home-page',
  access: { read: () => true, update: isStaff },
  hooks: { afterChange: [revalidateGlobal('home')] },
  fields: [
    { name: 'heroHeading', type: 'text', required: true, defaultValue: 'Move freely again.' },
    { name: 'heroSubheading', type: 'textarea', defaultValue: 'One-to-one physiotherapy in [City], built around what you want to get back to.' },
    { name: 'heroImage', type: 'upload', relationTo: 'media' },
    { name: 'intro', type: 'richText' },
    {
      name: 'featuredServices',
      type: 'relationship',
      relationTo: 'services',
      hasMany: true,
      maxRows: 6,
    },
  ],
}
