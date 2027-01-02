import { HeadingFeature, lexicalEditor } from '@payloadcms/richtext-lexical'
import type { CollectionConfig } from 'payload'

import { slugProblem } from '../lib/menu'
import { contentCollection, contentTeamOnly } from './content'
import { seoField } from './seoField'

// The page title is the only top heading, so the editor offers the smaller ones.
const editor = lexicalEditor({
  features: ({ defaultFeatures }) => [...defaultFeatures.filter((f) => f.key !== 'heading'), HeadingFeature({ enabledHeadingSizes: ['h2', 'h3'] })],
})

/** Pages the owner makes, such as /home-visits. Each is a stack of parts in any order. */
export const Pages: CollectionConfig = {
  slug: 'pages',
  admin: { hidden: contentTeamOnly, useAsTitle: 'title', defaultColumns: ['title', 'slug', 'inMenu', '_status'], description: 'Your own pages, for example about home visits. They appear on the site once published.' },
  defaultSort: 'title',
  ...contentCollection('pages'),
  fields: [
    { name: 'title', type: 'text', required: true, maxLength: 80 },
    {
      name: 'slug',
      label: 'Web address',
      type: 'text',
      required: true,
      unique: true,
      index: true,
      validate: (value: string | null | undefined) => slugProblem(value) ?? true,
      admin: { description: 'The end of the address: home-visits gives yoursite.com/home-visits. Changing it later breaks old links.' },
    },
    { name: 'lead', label: 'Introduction', type: 'textarea', maxLength: 300, admin: { description: 'Optional. One or two sentences under the title.' } },
    { name: 'image', label: 'Photo beside the title', type: 'upload', relationTo: 'media' },
    {
      name: 'parts',
      type: 'blocks',
      labels: { singular: 'Part', plural: 'Parts' },
      admin: { description: 'Add parts and drag them into order.' },
      blocks: [
        { slug: 'text', labels: { singular: 'Text', plural: 'Texts' }, fields: [{ name: 'text', type: 'richText', required: true, editor }] },
        {
          slug: 'photo',
          labels: { singular: 'Photo', plural: 'Photos' },
          fields: [
            { name: 'photo', type: 'upload', relationTo: 'media', required: true },
            { name: 'caption', type: 'text', maxLength: 200 },
          ],
        },
        {
          slug: 'videos',
          labels: { singular: 'Videos', plural: 'Videos' },
          fields: [
            { name: 'heading', type: 'text', maxLength: 80 },
            { name: 'videos', type: 'relationship', relationTo: 'videos', hasMany: true, required: true, admin: { description: 'Add YouTube and Instagram links under Videos first, then choose them here.' } },
          ],
        },
        {
          slug: 'booking',
          labels: { singular: 'Booking button', plural: 'Booking buttons' },
          fields: [{ name: 'label', type: 'text', required: true, maxLength: 40, defaultValue: 'Book an assessment' }],
        },
      ],
    },
    { name: 'inMenu', label: 'Show in the menu', type: 'checkbox', defaultValue: false, admin: { position: 'sidebar', description: 'Adds this page to the end of the menu. To choose its place, use Menu instead.' } },
    seoField,
  ],
}
