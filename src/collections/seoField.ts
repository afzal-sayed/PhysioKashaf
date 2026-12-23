import type { GroupField } from 'payload'

/** What Google and shared links show for a page. Everything is optional; empty fields are filled in automatically. */
export const seoField: GroupField = {
  name: 'seo',
  type: 'group',
  label: 'Search and sharing',
  fields: [
    {
      name: 'title',
      type: 'text',
      maxLength: 70,
      admin: { description: 'Optional. The blue line in Google, shown exactly as typed. About 60 characters fit.' },
    },
    {
      name: 'description',
      type: 'textarea',
      maxLength: 200,
      admin: { description: 'Optional. The grey text in Google. About 155 characters fit.' },
    },
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      admin: { description: 'Optional. Shown when the page is shared, for example on WhatsApp. A wide photo works best (1200 × 630).' },
    },
  ],
}
