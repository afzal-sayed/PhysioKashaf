import type { GlobalConfig } from 'payload'

import { hiddenExcept, ownerOnly } from '../access/roles'
import { seoField } from '../collections/seoField'
import { revalidateGlobal } from '../hooks/revalidate'

export const HomePage: GlobalConfig = {
  slug: 'home-page',
  admin: { hidden: hiddenExcept('owner') },
  access: { read: () => true, update: ownerOnly },
  hooks: { afterChange: [revalidateGlobal('home')] },
  fields: [
    { name: 'heroHeading', type: 'text', required: true, defaultValue: 'Move freely again.' },
    { name: 'heroSubheading', type: 'textarea', defaultValue: 'One-to-one physiotherapy in [City], built around what you want to get back to.', admin: { description: '[City] is replaced by the city saved under Practice.' } },
    { name: 'heroImage', type: 'upload', relationTo: 'media' },
    {
      name: 'heroCutout',
      type: 'upload',
      relationTo: 'media',
      admin: { description: 'Optional. The person only, on a transparent background (PNG or WebP). Lets the giant word sit behind them.' },
    },
    {
      name: 'heroWord',
      type: 'text',
      maxLength: 24,
      admin: { description: 'Optional. The giant word behind the person. Left empty, the practice name is used.' },
    },
    {
      name: 'slides',
      type: 'array',
      maxRows: 5,
      labels: { singular: 'Hero slide', plural: 'Hero slides' },
      admin: {
        description:
          'Optional. Leave empty (or add one) for a simple banner built from the heading above. Add two or more to turn the hero into a slider.',
      },
      fields: [
        { name: 'heading', type: 'text', required: true, maxLength: 80 },
        { name: 'subheading', type: 'textarea', maxLength: 200 },
        { name: 'image', type: 'upload', relationTo: 'media' },
        { name: 'ctaLabel', type: 'text', maxLength: 30, admin: { description: 'Button text, e.g. Book an assessment.' } },
        { name: 'ctaHref', type: 'text', admin: { description: 'A page on this site (/about) or a section (#faq), or an https link. Left empty, the button opens the booking form.' } },
      ],
    },
    { name: 'intro', type: 'richText' },
    {
      name: 'featuredServices',
      type: 'relationship',
      relationTo: 'services',
      hasMany: true,
      maxRows: 6,
    },
    seoField,
  ],
}
