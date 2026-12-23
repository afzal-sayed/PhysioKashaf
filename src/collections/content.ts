import { Forbidden, type CollectionBeforeOperationHook, type CollectionConfig } from 'payload'

import { hiddenExcept, is, ownerOnly, allow, publishedOrContentTeam, writeDrafts } from '../access/roles'
import { revalidateCollection, revalidateCollectionDelete } from '../hooks/revalidate'

/**
 * Whatever an editor saves becomes a draft, so a page that is already live stays as it is until
 * the owner publishes. Without this, saving with status "draft" would take the live page down.
 */
const editorsSaveDrafts: CollectionBeforeOperationHook = ({ args, operation, overrideAccess, req }) => {
  if (overrideAccess || !is(req.user, 'editor')) return args
  if (operation === 'restoreVersion') return { ...args, draft: true }
  if (operation !== 'create' && operation !== 'update') return args
  const data = (args as { data?: { _status?: string } }).data
  if (data?._status === 'published') throw new Forbidden(req.t)
  return { ...args, draft: true, data: { ...data, _status: 'draft' } }
}

/** Shared by services, posts, videos and FAQs: the owner does everything, editors write drafts. */
export const contentCollection = (tag: string): Pick<CollectionConfig, 'access' | 'hooks' | 'versions'> => ({
  access: {
    read: publishedOrContentTeam,
    readVersions: allow('owner', 'editor'),
    create: writeDrafts,
    update: writeDrafts,
    delete: ownerOnly,
  },
  versions: { drafts: true },
  hooks: {
    beforeOperation: [editorsSaveDrafts],
    afterChange: [revalidateCollection(tag)],
    afterDelete: [revalidateCollectionDelete(tag)],
  },
})

export const contentTeamOnly = hiddenExcept('owner', 'editor')
