import type { CollectionConfig } from 'payload'

import { allow, hiddenExcept, is } from '../access/roles'
import { BODY_AREAS } from '../lib/bodyAreas'
import { enquiriesCsv } from '../lib/csv'
import { ENQUIRY_STATUSES } from '../lib/enquiryStatus'
import { dayInIndia } from '../lib/notice'
import { VISIT_DAYS, VISIT_TIMES } from '../lib/visitTimes'

const frontDesk = allow('owner', 'receptionist')

/**
 * Stores only what a visitor enters in the enquiry form, and how staff followed it up.
 * No diagnosis or history fields. Visitors cannot read or write this collection: the public form
 * goes through a server action that validates and rate-limits.
 */
export const Enquiries: CollectionConfig = {
  slug: 'enquiries',
  admin: { hidden: hiddenExcept('owner', 'receptionist'), useAsTitle: 'name', defaultColumns: ['name', 'status', 'phone', 'day', 'time', 'area', 'createdAt'] },
  access: { read: frontDesk, create: frontDesk, update: frontDesk, delete: frontDesk },
  endpoints: [
    {
      // /api/enquiries/export
      path: '/export',
      method: 'get',
      handler: async ({ payload, user }) => {
        if (!is(user, 'owner')) return new Response('Only the owner can export enquiries.', { status: 403 })
        const { docs } = await payload.find({ collection: 'enquiries', pagination: false, depth: 0, overrideAccess: false, user })
        return new Response(enquiriesCsv(docs), {
          headers: {
            'Content-Type': 'text/csv; charset=utf-8',
            'Content-Disposition': `attachment; filename="enquiries-${dayInIndia(new Date())}.csv"`,
            'Cache-Control': 'private, no-store',
          },
        })
      },
    },
  ],
  timestamps: true,
  // Newest first.
  defaultSort: '-createdAt',
  fields: [
    {
      name: 'status',
      type: 'select',
      required: true,
      defaultValue: 'new',
      index: true,
      options: ENQUIRY_STATUSES.map((s) => ({ ...s })),
      admin: { position: 'sidebar', description: 'New: nobody has replied yet. Closed: no visit needed.' },
    },
    {
      name: 'notes',
      type: 'textarea',
      maxLength: 1000,
      admin: { position: 'sidebar', description: 'For staff only, for example "Call back after 5". No medical details here.' },
    },
    { name: 'name', type: 'text', required: true, maxLength: 120 },
    { name: 'phone', type: 'text', required: true, maxLength: 20 },
    {
      name: 'area',
      label: 'Where it hurts',
      type: 'select',
      options: BODY_AREAS.map((a) => ({ ...a })),
      admin: { description: 'Optional. Chosen by the visitor, not a diagnosis.' },
    },
    {
      type: 'row',
      fields: [
        { name: 'day', label: 'Preferred day', type: 'select', options: VISIT_DAYS.map((d) => ({ ...d })) },
        { name: 'time', label: 'Preferred time', type: 'select', options: VISIT_TIMES.map((t) => ({ ...t })) },
      ],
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
