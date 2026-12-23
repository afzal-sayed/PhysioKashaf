import type { CollectionConfig } from 'payload'

import { hiddenExcept, ownerField, ownerOnly, ownerOrSelf, roleOptions } from '../access/roles'
import { guardOwnerOnChange, guardOwnerOnDelete } from '../hooks/owner'
import { requireStrongPassword } from '../hooks/password'

/** Staff accounts. Everyone can edit their own name and password; only the owner manages people and roles. */
export const Users: CollectionConfig = {
  slug: 'users',
  admin: { useAsTitle: 'email', defaultColumns: ['email', 'name', 'role'], hidden: hiddenExcept('owner') },
  auth: { maxLoginAttempts: 5, lockTime: 15 * 60 * 1000 },
  // Payload still allows creating the very first user from the admin screen; it becomes the owner.
  access: { read: ownerOrSelf, create: ownerOnly, update: ownerOrSelf, delete: ownerOnly, unlock: ownerOnly },
  hooks: {
    beforeOperation: [requireStrongPassword],
    beforeChange: [guardOwnerOnChange],
    beforeDelete: [guardOwnerOnDelete],
  },
  fields: [
    { name: 'passwordRules', type: 'ui', admin: { components: { Field: '/components/admin/PasswordRules#PasswordRules' } } },
    { name: 'name', type: 'text', maxLength: 120 },
    {
      name: 'role',
      type: 'select',
      required: true,
      defaultValue: 'editor',
      options: roleOptions,
      saveToJWT: true,
      access: { create: ownerField, update: ownerField },
      admin: { description: 'Only an owner can change this. The first account is always an owner.' },
    },
  ],
}
