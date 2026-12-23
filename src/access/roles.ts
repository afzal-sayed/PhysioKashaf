import type { Access, FieldAccess, PayloadRequest } from 'payload'

export type Role = 'owner' | 'receptionist' | 'editor'

export const roleOptions: { label: string; value: Role }[] = [
  { label: 'Owner: everything', value: 'owner' },
  { label: 'Receptionist: enquiries only', value: 'receptionist' },
  { label: 'Content editor: drafts and photos', value: 'editor' },
]

type Requester = PayloadRequest['user'] | { role?: string | null } | null | undefined

/** The signed-in user's role. Payload reads the user from the database on every request. */
export const roleOf = (user: Requester): Role | undefined => (user as { role?: Role } | null | undefined)?.role

export const is = (user: Requester, ...roles: Role[]) => {
  const role = roleOf(user)
  return role !== undefined && roles.includes(role)
}

export const allow =
  (...roles: Role[]): Access =>
  ({ req }) =>
    is(req.user, ...roles)

export const ownerOnly = allow('owner')
export const ownerField: FieldAccess = ({ req }) => is(req.user, 'owner')

/** The owner reaches every account; everyone else only their own. */
export const ownerOrSelf: Access = ({ req: { user } }) => {
  if (!user) return false
  return is(user, 'owner') || { id: { equals: user.id } }
}

/** Visitors and receptionists see published documents only. Pair with `versions.drafts`. */
export const publishedOrContentTeam: Access = ({ req: { user } }) =>
  is(user, 'owner', 'editor') || { _status: { equals: 'published' } }

/** Editors may write, but anything that would publish is refused. This also hides the Publish button. */
export const writeDrafts: Access = ({ req: { user }, data }) =>
  is(user, 'owner') || (is(user, 'editor') && data?._status !== 'published')

/** Hides a section of the admin from roles that cannot use it. The access rules do the protecting. */
export const hiddenExcept =
  (...roles: Role[]) =>
  ({ user }: { user: unknown }) =>
    !is(user as Requester, ...roles)
