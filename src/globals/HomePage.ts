import type { GlobalConfig } from 'payload'

import { isStaff } from '../access/isStaff'
import { revalidateGlobal } from '../hooks/revalidate'

export const HomePage: GlobalConfig = {
  slug: 'home-page',
  access: { read: () => true, update: isStaff },
  hooks: { afterChange: [revalidateGlobal('home')] },
  fields: [
    { name: 'heroHeading', type: 'text', required: true, defaultValue: '[Hero heading]' },
    { name: 'heroSubheading', type: 'textarea', defaultValue: '[Hero subheading]' },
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
