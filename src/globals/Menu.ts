import type { GlobalConfig } from 'payload'

import { hiddenExcept, ownerOnly } from '../access/roles'
import { revalidateGlobal } from '../hooks/revalidate'
import { MAX_MENU, SITE_PAGES } from '../lib/menu'

const when = (type: string) => (_: unknown, sibling: { type?: string }) => sibling?.type === type

export const Menu: GlobalConfig = {
  slug: 'menu',
  admin: { hidden: hiddenExcept('owner'), description: 'The links at the top of the site, in the phone menu and at the bottom. Leave the list empty for the usual menu: Services, About, Blog, Videos, Contact.' },
  access: { read: () => true, update: ownerOnly },
  hooks: { afterChange: [revalidateGlobal('menu')] },
  fields: [
    {
      name: 'items',
      label: 'Links',
      type: 'array',
      maxRows: MAX_MENU,
      labels: { singular: 'Link', plural: 'Links' },
      admin: { description: 'Drag to change the order. A page that is not published is left out. Privacy and Terms are always at the bottom of the site. With more than about seven links, computers show the menu button too.' },
      fields: [
        {
          name: 'type',
          type: 'radio',
          required: true,
          defaultValue: 'site',
          options: [
            { value: 'site', label: 'A standard page' },
            { value: 'page', label: 'One of my pages' },
            { value: 'link', label: 'Another website' },
          ],
        },
        { name: 'site', label: 'Standard page', type: 'select', required: true, options: SITE_PAGES.map((p) => ({ ...p })), admin: { condition: when('site') } },
        { name: 'page', type: 'relationship', relationTo: 'pages', required: true, admin: { condition: when('page') } },
        {
          name: 'url',
          label: 'Web address',
          type: 'text',
          validate: (value: string | null | undefined) => {
            try {
              if (new URL(value ?? '').protocol === 'https:') return true
            } catch {
              // Not a full web address.
            }
            return 'Enter a full address that starts with https://'
          },
          admin: { condition: when('link') },
        },
        {
          name: 'label',
          label: 'Name in the menu',
          type: 'text',
          maxLength: 24,
          validate: (value: string | null | undefined, { siblingData }: { siblingData: unknown }) => {
            if ((value ?? '').length > 24) return 'Use 24 characters or fewer.'
            return (siblingData as { type?: string }).type !== 'link' || Boolean(value?.trim()) || 'Enter the name to show.'
          },
          admin: { description: 'Optional for your own pages: the page’s title is used.' },
        },
      ],
    },
  ],
}
