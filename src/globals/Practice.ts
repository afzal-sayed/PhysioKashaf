import type { GlobalConfig } from 'payload'

import { hiddenExcept, ownerOnly } from '../access/roles'
import { revalidateGlobal } from '../hooks/revalidate'
import { phoneProblem } from '../lib/contact'
import { dayInIndia } from '../lib/notice'
import { isOn, SOCIAL_SITES } from '../lib/social'

// The site name is PhysioKashaf. City, phone and registration number stay obvious placeholders until the owner supplies them.
export const Practice: GlobalConfig = {
  slug: 'practice',
  admin: { hidden: hiddenExcept('owner') },
  access: { read: () => true, update: ownerOnly },
  hooks: { afterChange: [revalidateGlobal('practice')] },
  fields: [
    { name: 'name', type: 'text', required: true, defaultValue: 'PhysioKashaf' },
    { name: 'city', type: 'text', required: true, defaultValue: '[City]' },
    {
      name: 'phone',
      type: 'text',
      required: true,
      defaultValue: '[Phone number]',
      validate: (value: string | null | undefined) => (value?.trim() ? (phoneProblem(value) ?? true) : 'Enter the clinic’s phone number.'),
    },
    {
      name: 'whatsapp',
      type: 'text',
      defaultValue: '[WhatsApp number]',
      validate: (value: string | null | undefined) => (value?.trim() ? (phoneProblem(value, { whatsapp: true }) ?? true) : true),
    },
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
    {
      name: 'social',
      type: 'group',
      label: 'Social media',
      admin: { description: 'Paste the full link to each profile. Empty ones are not shown.' },
      fields: SOCIAL_SITES.map(({ name, label, hosts, example }) => ({
        name,
        label,
        type: 'text' as const,
        validate: (value: string | null | undefined) => !value?.trim() || isOn(hosts, value.trim()) || `Enter a link such as ${example}`,
        admin: { placeholder: example },
      })),
    },
    {
      name: 'notice',
      type: 'group',
      label: 'Notice across the top of the site',
      admin: { description: 'For example “Closed for Diwali, 7 to 9 November”. Leave the text empty to show nothing.' },
      fields: [
        { name: 'text', type: 'text', maxLength: 160 },
        {
          type: 'row',
          fields: [
            { name: 'from', type: 'date', admin: { width: '50%', date: { pickerAppearance: 'dayOnly', displayFormat: 'd MMM yyyy' }, description: 'First day it shows. Empty: now.' } },
            {
              name: 'until',
              type: 'date',
              admin: { width: '50%', date: { pickerAppearance: 'dayOnly', displayFormat: 'd MMM yyyy' }, description: 'Last day it shows. Empty: until you remove the text.' },
              validate: (value: Date | string | null | undefined, { siblingData }: { siblingData: unknown }) => {
                const from = (siblingData as { from?: string | null }).from
                return !value || !from || dayInIndia(value) >= dayInIndia(from) || 'The last day must not be before the first day.'
              },
            },
          ],
        },
      ],
    },
    {
      name: 'fees',
      type: 'array',
      labels: { singular: 'Fee', plural: 'Fees' },
      admin: { description: 'Shown on the Services page. With no fees here, the section is hidden.' },
      fields: [
        { name: 'name', type: 'text', required: true, maxLength: 80, admin: { description: 'For example “First visit”.' } },
        { name: 'price', label: 'Price in rupees', type: 'number', required: true, min: 0, max: 1000000, admin: { description: '0 shows as “Free”.' } },
        { name: 'details', type: 'text', maxLength: 120, admin: { description: 'Optional, for example “45 minutes, with assessment”.' } },
      ],
    },
    { name: 'feesNote', label: 'Note under the fees', type: 'textarea', maxLength: 300, admin: { description: 'Optional, for example how people can pay.' } },
  ],
}
