import { revalidateTag } from 'next/cache.js'
import type { CollectionAfterChangeHook, CollectionAfterDeleteHook, GlobalAfterChangeHook } from 'payload'

function safeRevalidate(tag: string) {
  try {
    revalidateTag(tag, 'max')
  } catch {
    // Outside a Next.js request (scripts, seeds) there is no cache to refresh.
  }
}

export const revalidateCollection =
  (tag: string): CollectionAfterChangeHook =>
  ({ doc }) => {
    safeRevalidate(tag)
    return doc
  }

export const revalidateCollectionDelete =
  (tag: string): CollectionAfterDeleteHook =>
  ({ doc }) => {
    safeRevalidate(tag)
    return doc
  }

export const revalidateGlobal =
  (tag: string): GlobalAfterChangeHook =>
  ({ doc }) => {
    safeRevalidate(tag)
    return doc
  }
