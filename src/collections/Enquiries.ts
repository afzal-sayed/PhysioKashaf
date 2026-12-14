import type { CollectionConfig } from 'payload'

import { isStaff } from '../access/isStaff'

/**
 * Phase 1 stores only what a visitor types into the enquiry form.
 * No diagnosis or history fields. Visitors cannot read or write this collection;
 * the public form will submit through a server action that validates and rate-limits.
 */
export const Enquiries: CollectionConfig = {
  slug: 'enquiries',
  admin: { useAsTitle: 'name', defaultColumns: ['name', 'phone', 'createdAt'] },
  access: { read: isStaff, create: isStaff, update: isStaff, delete: isStaff },
  timestamps: true,
  fields: [
    { name: 'name', type: 'text', required: true, maxLength: 120 },
    { name: 'phone', type: 'text', required: true, maxLength: 20 },
    { name: 'message', type: 'textarea', required: true, maxLength: 2000 },
    {
      name: 'consent',
      type: 'checkbox',
      required: true,
      validate: (v: unknown) => (v === true ? true : 'Consent is required to store an enquiry.'),
    },
  ],
}
