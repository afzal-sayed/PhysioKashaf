import type { GlobalConfig } from 'payload'

import { hiddenExcept, ownerOnly } from '../access/roles'
import { revalidateGlobal } from '../hooks/revalidate'

// The site name is PhysioKashaf. City, phone and registration number stay obvious placeholders until the owner supplies them.
export const Practice: GlobalConfig = {
  slug: 'practice',
  admin: { hidden: hiddenExcept('owner') },
  access: { read: () => true, update: ownerOnly },
  hooks: { afterChange: [revalidateGlobal('practice')] },
  fields: [
    { name: 'name', type: 'text', required: true, defaultValue: 'PhysioKashaf' },
    { name: 'city', type: 'text', required: true, defaultValue: '[City]' },
    { name: 'phone', type: 'text', required: true, defaultValue: '[Phone number]' },
    { name: 'whatsapp', type: 'text', defaultValue: '[WhatsApp number]' },
    { name: 'registrationNumber', type: 'text', defaultValue: '[Registration number]' },
    { name: 'address', type: 'textarea', defaultValue: '[Clinic address]' },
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
