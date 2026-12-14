import type { Access, FieldAccess } from 'payload'

/** Phase 1: every logged-in user is staff. Roles arrive with the patient portal. */
export const isStaff: Access = ({ req: { user } }) => Boolean(user)

export const isStaffField: FieldAccess = ({ req: { user } }) => Boolean(user)

/**
 * Anonymous visitors see published documents only; staff see everything.
 * Pair with `versions.drafts` on the collection.
 */
export const publishedOrStaff: Access = ({ req: { user } }) => {
  if (user) return true
  return { _status: { equals: 'published' } }
}
