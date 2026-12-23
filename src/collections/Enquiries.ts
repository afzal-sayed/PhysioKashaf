import type { CollectionConfig } from 'payload'

import { allow, hiddenExcept } from '../access/roles'
import { BODY_AREAS } from '../lib/bodyAreas'

const frontDesk = allow('owner', 'receptionist')

/**
 * Phase 1 stores only what a visitor types into the enquiry form.
 * No diagnosis or history fields. Visitors cannot read or write this collection;
 * the public form will submit through a server action that validates and rate-limits.
 */
export const Enquiries: CollectionConfig = {
  slug: 'enquiries',
  admin: { hidden: hiddenExcept('owner', 'receptionist'), useAsTitle: 'name', defaultColumns: ['name', 'phone', 'area', 'createdAt'] },
  access: { read: frontDesk, create: frontDesk, update: frontDesk, delete: frontDesk },
  timestamps: true,
  fields: [
    { name: 'name', type: 'text', required: true, maxLength: 120 },
    { name: 'phone', type: 'text', required: true, maxLength: 20 },
    {
      name: 'area',
      label: 'Where it hurts',
      type: 'select',
      options: BODY_AREAS.map((a) => ({ ...a })),
      admin: { description: 'Optional. Chosen by the visitor, not a diagnosis.' },
    },
    { name: 'message', type: 'textarea', required: true, maxLength: 2000 },
    {
      name: 'consent',
      type: 'checkbox',
      required: true,
      validate: (v: unknown) => (v === true ? true : 'Consent is required to store an enquiry.'),
    },
  ],
}
