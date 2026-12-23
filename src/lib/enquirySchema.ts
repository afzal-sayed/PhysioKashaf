import { toBodyArea, type BodyArea } from './bodyAreas'

export type EnquiryInput = {
  name?: string
  phone?: string
  area?: string
  message?: string
  consent?: string
  website?: string
}

/** What the visitor entered, sent back so that an error never costs them their work. */
export type EnquiryValues = { name: string; phone: string; message: string; area?: BodyArea; consent: boolean }

const MIN_MESSAGE = 5

export type ParsedEnquiry =
  | { ok: true; data: { name: string; phone: string; area?: BodyArea; message: string } }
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

/** Server-side validation. The browser checks are only a convenience. */
export function parseEnquiry(input: EnquiryInput): ParsedEnquiry {
  const name = (input.name ?? '').trim()
  const phoneRaw = (input.phone ?? '').trim()
  const message = (input.message ?? '').trim()
  // Optional. Anything that is not on the list is ignored.
  const area = toBodyArea(input.area)
  const errors: Record<string, string> = {}

  if (name.length < 2) errors.name = 'Please enter your name.'
  else if (name.length > 120) errors.name = 'Please use 120 characters or fewer.'

  const phone = normalisePhone(phoneRaw)
  if (!phone) errors.phone = 'Please enter a 10-digit mobile number, for example 98765 43210.'

  if (message.length < MIN_MESSAGE) errors.message = `Please write at least ${MIN_MESSAGE} characters, so we know how to help.`
  else if (message.length > 2000) errors.message = 'Please use 2000 characters or fewer.'

  const consent = input.consent === 'on' || input.consent === 'true'
  if (!consent) {
    errors.consent = 'Please tick the box so we can store your enquiry and contact you.'
  }

  if (Object.keys(errors).length > 0 || !phone) {
    return { ok: false, errors, values: { name, phone: phoneRaw, area, message, consent } }
  }
  return { ok: true, data: { name, phone, area, message } }
}
