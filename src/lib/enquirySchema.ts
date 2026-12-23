import { toBodyArea, type BodyArea } from './bodyAreas'
import { toVisitDay, toVisitTime, type VisitDay, type VisitTime } from './visitTimes'

export type EnquiryInput = {
  name?: string
  phone?: string
  area?: string
  day?: string
  time?: string
  message?: string
  consent?: string
  website?: string
}

/** What the visitor entered, sent back so that an error never costs them their work. */
export type EnquiryValues = Choices & { name: string; phone: string; message: string; consent: boolean }

/** Optional choices from fixed lists. */
type Choices = { area?: BodyArea; day?: VisitDay; time?: VisitTime }

const MIN_MESSAGE = 5

export type ParsedEnquiry =
  | { ok: true; data: Choices & { name: string; phone: string; message: string } }
  | { ok: false; errors: Record<string, string>; values: EnquiryValues }

/** Indian mobile: 10 digits starting 6 to 9, with optional +91, 91 or 0 in front. Returns +91XXXXXXXXXX. */
export function normalisePhone(raw: string): string | null {
  let d = raw.replace(/[\s\-().]/g, '')
  if (!/^\+?\d+$/.test(d)) return null
  d = d.replace(/^\+/, '')
  if (d.length === 12 && d.startsWith('91')) d = d.slice(2)
  else if (d.length === 11 && d.startsWith('0')) d = d.slice(1)
  return /^[6-9]\d{9}$/.test(d) ? `+91${d}` : null
}

/** What was typed and chosen, tidied. A choice that is not on its list is ignored. */
export function enquiryValues(input: EnquiryInput): EnquiryValues {
  return {
    name: (input.name ?? '').trim(),
    phone: (input.phone ?? '').trim(),
    message: (input.message ?? '').trim(),
    area: toBodyArea(input.area),
    day: toVisitDay(input.day),
    time: toVisitTime(input.time),
    consent: input.consent === 'on' || input.consent === 'true',
  }
}

/** Server-side validation. The browser checks are only a convenience. */
export function parseEnquiry(input: EnquiryInput): ParsedEnquiry {
  const values = enquiryValues(input)
  const { name, message, consent, area, day, time } = values
  const errors: Record<string, string> = {}

  if (name.length < 2) errors.name = 'Please enter your name.'
  else if (name.length > 120) errors.name = 'Please use 120 characters or fewer.'

  const phone = normalisePhone(values.phone)
  if (!phone) errors.phone = 'Please enter a 10-digit mobile number, for example 98765 43210.'

  if (message.length < MIN_MESSAGE) errors.message = `Please write at least ${MIN_MESSAGE} characters, so we know how to help.`
  else if (message.length > 2000) errors.message = 'Please use 2000 characters or fewer.'

  if (!consent) {
    errors.consent = 'Please tick the box so we can store your enquiry and contact you.'
  }

  if (Object.keys(errors).length > 0 || !phone) {
    return { ok: false, errors, values }
  }
  return { ok: true, data: { name, phone, area, day, time, message } }
}
