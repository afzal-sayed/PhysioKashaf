import type { CollectionConfig } from 'payload'

import { ownerOnly } from '../access/roles'

/** Rate-limit bookkeeping for the enquiry form. Holds a salted hash and a time, nothing else. */
export const EnquiryAttempts: CollectionConfig = {
  slug: 'enquiry-attempts',
  admin: { hidden: true },
  access: { read: ownerOnly, create: ownerOnly, update: () => false, delete: ownerOnly },
  timestamps: true,
  fields: [{ name: 'keyHash', type: 'text', required: true, index: true }],
}
