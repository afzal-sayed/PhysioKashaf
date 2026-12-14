import type { CollectionConfig } from 'payload'

import { isStaff } from '../access/isStaff'

/** Rate-limit bookkeeping for the enquiry form. Holds a salted hash and a time, nothing else. */
export const EnquiryAttempts: CollectionConfig = {
  slug: 'enquiry-attempts',
  admin: { hidden: true },
  access: { read: isStaff, create: isStaff, update: () => false, delete: isStaff },
  timestamps: true,
  fields: [{ name: 'keyHash', type: 'text', required: true, index: true }],
}
