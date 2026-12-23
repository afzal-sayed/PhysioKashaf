import type { GlobalConfig } from 'payload'

import { hiddenExcept, ownerOnly } from '../access/roles'
import { revalidateGlobal } from '../hooks/revalidate'

/**
 * The physiotherapist's portfolio. Anything factual (years, patient numbers, degrees) is a
 * bracketed placeholder until the owner supplies real, checkable values.
 */
export const Portfolio: GlobalConfig = {
  slug: 'portfolio',
  admin: { hidden: hiddenExcept('owner') },
  access: { read: () => true, update: ownerOnly },
  hooks: { afterChange: [revalidateGlobal('portfolio')] },
  fields: [
    { name: 'doctorName', type: 'text', required: true, defaultValue: '[Doctor name]' },
    { name: 'title', type: 'text', required: true, defaultValue: '[Title, for example Consultant Physiotherapist]' },
    { name: 'photo', type: 'upload', relationTo: 'media', admin: { description: 'A real photo with consent. Optional.' } },
    { name: 'intro', type: 'richText' },
    {
      name: 'stats',
      type: 'array',
      maxRows: 4,
      labels: { singular: 'Highlight', plural: 'Highlights' },
      fields: [
        { name: 'value', type: 'text', required: true, maxLength: 12, admin: { description: 'For example 12+' } },
        { name: 'label', type: 'text', required: true, maxLength: 40, admin: { description: 'For example years of practice' } },
      ],
    },
    {
      name: 'qualifications',
      type: 'array',
      labels: { singular: 'Qualification', plural: 'Qualifications' },
      fields: [
        { name: 'degree', type: 'text', required: true },
        { name: 'institution', type: 'text' },
        { name: 'year', type: 'text', maxLength: 10 },
      ],
    },
    {
      name: 'specialties',
      type: 'array',
      labels: { singular: 'Specialty', plural: 'Specialties' },
      fields: [{ name: 'name', type: 'text', required: true }],
    },
    {
      name: 'memberships',
      type: 'array',
      labels: { singular: 'Membership', plural: 'Memberships' },
      fields: [{ name: 'name', type: 'text', required: true }],
    },
  ],
}
