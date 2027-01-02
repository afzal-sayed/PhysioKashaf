import type { CollectionConfig, FieldAccess } from 'payload'

import { is } from '../access/roles'
import { contentCollection, contentTeamOnly } from './content'

const contentTeam: FieldAccess = ({ req }) => is(req.user, 'owner', 'editor')

/** What patients say, typed in by staff. Publishing needs the patient's consent; how it was given stays private. */
export const Reviews: CollectionConfig = {
  slug: 'reviews',
  admin: {
    hidden: contentTeamOnly,
    useAsTitle: 'name',
    defaultColumns: ['name', 'service', '_status'],
    description: 'Real words from real patients only. Check your professional council’s rules on publishing patient reviews first.',
  },
  defaultSort: 'order',
  ...contentCollection('reviews'),
  fields: [
    { name: 'name', label: 'Name as shown', type: 'text', required: true, maxLength: 60, admin: { description: 'As the patient agreed, for example a first name and initial.' } },
    { name: 'text', label: 'Review', type: 'textarea', required: true, maxLength: 600, admin: { description: 'The patient’s own words. Leave out medical details they did not agree to share.' } },
    { name: 'service', type: 'relationship', relationTo: 'services', admin: { description: 'Optional. The review also appears on that service’s page, which shows what the patient was treated for.' } },
    {
      name: 'consent',
      label: 'Patient consent',
      type: 'checkbox',
      defaultValue: false,
      access: { read: contentTeam },
      validate: (value: unknown) => value === true || 'The patient must agree before this is published.',
      admin: { description: 'The patient agreed to these words, this name and the service shown here being published on the website. If they change their mind, unpublish the review.' },
    },
    { name: 'consentNote', label: 'How and when they agreed', type: 'text', maxLength: 200, access: { read: contentTeam }, admin: { description: 'Private, for example “Signed form, 4 January 2027”.' } },
    { name: 'order', type: 'number', required: true, defaultValue: 100 },
  ],
}
