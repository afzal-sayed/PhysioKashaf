import type { Payload } from 'payload'

import { formatIndianTime } from './format'
import { allowAttempt } from './rateLimit'
import { reviewErrors, reviewValues, type ReviewInput, type ReviewValues } from './reviewSchema'

export type ReviewResult = { ok: true } | { ok: false; errors: Record<string, string>; values: ReviewValues }

const MAX_REVIEWS_PER_HOUR = 3

/**
 * Handles one review sent from the website. It is stored as a draft: only the owner can publish it.
 * Writes use the server's own access on purpose: visitors cannot create reviews directly.
 */
export async function processReview(payload: Payload, input: ReviewInput, opts: { ip: string; now?: Date }): Promise<ReviewResult> {
  // A filled hidden field means a bot. Look successful, store nothing.
  if ((input.website ?? '').trim() !== '') return { ok: true }

  const values = reviewValues(input)
  const errors = reviewErrors(values)
  if (Object.keys(errors).length > 0) return { ok: false, errors, values }

  const now = opts.now ?? new Date()
  if (!(await allowAttempt(payload, `review:${opts.ip}`, MAX_REVIEWS_PER_HOUR, now))) {
    return { ok: false, errors: { form: 'Too many reviews have come from this connection. Please try again in an hour.' }, values }
  }

  const { name, text } = values
  const same = await payload.count({ collection: 'reviews', where: { and: [{ name: { equals: name } }, { text: { equals: text } }] } })
  if (same.totalDocs > 0) return { ok: true }

  // Only a service that visitors can see may be named.
  const id = /^\d{1,9}$/.test(values.service) ? Number(values.service) : null
  const service = id === null ? null : await payload.findByID({ collection: 'services', id, depth: 0, disableErrors: true, overrideAccess: false, user: null })

  await payload.create({
    collection: 'reviews',
    draft: true,
    data: { name, text, service: service?.id, consent: true, consentNote: `Ticked the box on the website, ${formatIndianTime(now.toISOString())}`, source: 'website', order: 100, _status: 'draft' },
  })
  return { ok: true }
}
