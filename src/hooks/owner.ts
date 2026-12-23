import { APIError, type CollectionBeforeChangeHook, type CollectionBeforeDeleteHook, type Payload, type PayloadRequest } from 'payload'

async function otherOwners(payload: Payload, id: number | string | undefined, req?: PayloadRequest) {
  const { totalDocs } = await payload.count({
    collection: 'users',
    where: { and: [{ role: { equals: 'owner' } }, ...(id === undefined ? [] : [{ id: { not_equals: id } }])] },
    req,
  })
  return totalDocs
}

/** The first account is always the owner. After that there must always be at least one. */
export const guardOwnerOnChange: CollectionBeforeChangeHook = async ({ data, operation, originalDoc, req }) => {
  if (operation === 'create') {
    const { totalDocs } = await req.payload.count({ collection: 'users', req })
    return totalDocs === 0 ? { ...data, role: 'owner' } : data
  }
  const demoted = originalDoc?.role === 'owner' && data.role !== undefined && data.role !== 'owner'
  if (demoted && (await otherOwners(req.payload, originalDoc.id, req)) === 0) {
    throw new APIError('There must be at least one owner. Make someone else an owner first.', 400, null, true)
  }
  return data
}

export const guardOwnerOnDelete: CollectionBeforeDeleteHook = async ({ context, id, req }) => {
  if (context.allowNoOwner) return
  const user = await req.payload.findByID({ collection: 'users', id, req, depth: 0, disableErrors: true })
  if (user?.role === 'owner' && (await otherOwners(req.payload, id, req)) === 0) {
    throw new APIError('The last owner cannot be deleted. Make someone else an owner first.', 400, null, true)
  }
}

/** Accounts made before roles existed have no owner among them: the oldest one becomes it. */
export async function ensureOwner(payload: Payload) {
  if ((await otherOwners(payload, undefined)) > 0) return
  const { docs } = await payload.find({ collection: 'users', sort: 'createdAt', limit: 1, depth: 0 })
  if (docs[0]) await payload.update({ collection: 'users', id: docs[0].id, data: { role: 'owner' } })
}
