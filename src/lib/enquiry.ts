import { createHash } from 'crypto'
import type { Payload } from 'payload'

import { parseEnquiry, type EnquiryInput, type EnquiryValues } from './enquirySchema'

export type EnquiryResult =
  | { ok: true }
  | { ok: false; errors: Record<string, string>; values?: EnquiryValues }

export const MAX_ATTEMPTS_PER_HOUR = 5
const HOUR = 60 * 60 * 1000
const DUPLICATE_WINDOW = 10 * 60 * 1000

/** Attempts are keyed by a salted hash so the address itself is never stored. */
const keyFor = (ip: string) =>
  createHash('sha256').update(`${process.env.PAYLOAD_SECRET ?? ''}:${ip}`).digest('hex')

/**
 * Handles one enquiry submission. Never logs the body or the phone number.
 * Writes use the server's own access (overrideAccess) on purpose: visitors cannot create enquiries
 * directly, only through this function after validation and rate limiting.
 */
export async function processEnquiry(
  payload: Payload,
  input: EnquiryInput,
  opts: { ip: string; now?: Date },
): Promise<EnquiryResult> {
  const now = opts.now ?? new Date()
  const keyHash = keyFor(opts.ip)
  const since = new Date(now.getTime() - HOUR).toISOString()

  // 1. Rate limit: five tries per address per hour.
  const recent = await payload.count({
    collection: 'enquiry-attempts',
    where: { and: [{ keyHash: { equals: keyHash } }, { createdAt: { greater_than: since } }] },
  })
  if (recent.totalDocs >= MAX_ATTEMPTS_PER_HOUR) {
    return { ok: false, errors: { form: 'Too many attempts. Please try again in an hour, or call us.' } }
  }
  await payload.create({ collection: 'enquiry-attempts', data: { keyHash } })
  // Housekeeping: attempts older than an hour are no longer needed.
  await payload.delete({ collection: 'enquiry-attempts', where: { createdAt: { less_than: since } } })

  // 2. Honeypot: a filled hidden field means a bot. Look successful, store nothing.
  if ((input.website ?? '').trim() !== '') return { ok: true }

  // 3. Validate on the server.
  const parsed = parseEnquiry(input)
  if (!parsed.ok) return parsed

  // 4. The same phone and message within 10 minutes is a double submit: keep one record.
  const dupSince = new Date(now.getTime() - DUPLICATE_WINDOW).toISOString()
  const duplicate = await payload.count({
    collection: 'enquiries',
    where: {
      and: [
        { phone: { equals: parsed.data.phone } },
        { message: { equals: parsed.data.message } },
        { createdAt: { greater_than: dupSince } },
      ],
    },
  })
  if (duplicate.totalDocs > 0) return { ok: true }

  await payload.create({ collection: 'enquiries', data: { ...parsed.data, consent: true } })
  return { ok: true }
}
