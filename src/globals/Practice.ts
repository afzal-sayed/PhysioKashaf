import type { GlobalConfig } from 'payload'

import { isStaff } from '../access/isStaff'
import { revalidateGlobal } from '../hooks/revalidate'

// The site name is PhysioKashaf. City, phone and registration number stay obvious placeholders until the owner supplies them.
export const Practice: GlobalConfig = {
  slug: 'practice',
  access: { read: () => true, update: isStaff },
  hooks: { afterChange: [revalidateGlobal('practice')] },
  fields: [
    { name: 'name', type: 'text', required: true, defaultValue: 'PhysioKashaf' },
    { name: 'city', type: 'text', required: true, defaultValue: '[City]' },
    { name: 'phone', type: 'text', required: true, defaultValue: '[Phone number]' },
    { name: 'whatsapp', type: 'text', defaultValue: '[WhatsApp number]' },
    { name: 'registrationNumber', type: 'text', defaultValue: '[Registration number]' },
    { name: 'address', type: 'textarea', defaultValue: '[Clinic address]' },
    { name: 'qualifications', type: 'textarea', defaultValue: '[Qualifications]' },
    { name: 'about', type: 'richText' },
    { name: 'aboutImage', type: 'upload', relationTo: 'media' },
    {
      name: 'hours',
      type: 'array',
      labels: { singular: 'Opening hours row', plural: 'Opening hours' },
      fields: [
        { name: 'days', type: 'text', required: true },
        { name: 'time', type: 'text', required: true },
      ],
    },
  ],
}
