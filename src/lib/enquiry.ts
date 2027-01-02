import type { Payload } from 'payload'

import { enquiryValues, parseEnquiry, type EnquiryInput, type EnquiryValues } from './enquirySchema'
import { allowAttempt } from './rateLimit'

export type EnquiryResult =
  | { ok: true }
  | { ok: false; errors: Record<string, string>; values: EnquiryValues }

const MAX_ENQUIRIES_PER_HOUR = 5
const DUPLICATE_WINDOW = 10 * 60 * 1000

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
  // 1. Honeypot: a filled hidden field means a bot. Look successful, store nothing.
  if ((input.website ?? '').trim() !== '') return { ok: true }

  // 2. Validate on the server. Mistakes do not count towards the limit below.
  const parsed = parseEnquiry(input)
  if (!parsed.ok) return parsed

  // 3. Rate limit: five complete enquiries per address per hour.
  const now = opts.now ?? new Date()
  if (!(await allowAttempt(payload, opts.ip, MAX_ENQUIRIES_PER_HOUR, now))) {
    return {
      ok: false,
      errors: { form: 'Too many enquiries have come from this connection. Please try again in an hour, or call us.' },
      values: enquiryValues(input),
    }
  }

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

  await payload.create({ collection: 'enquiries', data: { ...parsed.data, consent: true, status: 'new' } })
  return { ok: true }
}
