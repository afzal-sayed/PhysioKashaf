import { createHash } from 'crypto'
import type { Payload } from 'payload'

const HOUR = 60 * 60 * 1000

/** Attempts are keyed by a salted hash so the address itself is never stored. */
const keyFor = (value: string) => createHash('sha256').update(`${process.env.PAYLOAD_SECRET ?? ''}:${value}`).digest('hex')

/** Notes one attempt, unless this address already used up its tries in the last hour. Returns whether it may go on. */
export async function allowAttempt(payload: Payload, address: string, max: number, now = new Date()) {
  const keyHash = keyFor(address)
  const since = new Date(now.getTime() - HOUR).toISOString()
  const recent = await payload.count({
    collection: 'enquiry-attempts',
    where: { and: [{ keyHash: { equals: keyHash } }, { createdAt: { greater_than: since } }] },
  })
  if (recent.totalDocs >= max) return false
  await payload.create({ collection: 'enquiry-attempts', data: { keyHash } })
  // Housekeeping: attempts older than an hour are no longer needed.
  await payload.delete({ collection: 'enquiry-attempts', where: { createdAt: { less_than: since } } })
  return true
}
