import type { CollectionConfig } from 'payload'

import { isStaff } from '../access/isStaff'

export const Users: CollectionConfig = {
  slug: 'users',
  admin: { useAsTitle: 'email' },
  auth: { maxLoginAttempts: 5, lockTime: 15 * 60 * 1000 },
  // Payload still allows creating the very first user from the admin screen.
  access: { read: isStaff, create: isStaff, update: isStaff, delete: isStaff },
  fields: [],
}
