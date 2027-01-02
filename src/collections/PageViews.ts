import type { CollectionConfig } from 'payload'

import { ownerOnly } from '../access/roles'

/** How often each page was opened on each day. Nothing about who opened it. Written only by lib/visits.ts. */
export const PageViews: CollectionConfig = {
  slug: 'page-views',
  admin: { hidden: true },
  access: { read: ownerOnly, create: () => false, update: () => false, delete: ownerOnly },
  timestamps: false,
  indexes: [{ fields: ['day', 'path'], unique: true }],
  fields: [
    { name: 'day', type: 'text', required: true },
    { name: 'path', type: 'text', required: true },
    { name: 'views', type: 'number', required: true },
  ],
}
