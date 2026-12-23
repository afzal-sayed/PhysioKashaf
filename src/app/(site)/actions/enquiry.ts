'use server'

import { headers } from 'next/headers.js'
import { getPayload } from 'payload'

import config from '@/payload.config'
import { toBodyArea } from '@/lib/bodyAreas'
import { processEnquiry, type EnquiryResult } from '@/lib/enquiry'

/**
 * The visitor's address, used only to rate-limit (it is hashed before it is stored).
 * Behind a proxy or CDN, make sure the platform sets x-forwarded-for itself.
 */
async function clientAddress() {
  const h = await headers()
  const forwarded = h.get('x-forwarded-for')?.split(',')[0]?.trim()
  return forwarded || h.get('x-real-ip') || 'unknown'
}

export async function submitEnquiry(formData: FormData): Promise<EnquiryResult> {
  const text = (key: string) => {
    const v = formData.get(key)
    return typeof v === 'string' ? v : ''
  }
  const input = { name: text('name'), phone: text('phone'), area: text('area'), message: text('message'), consent: text('consent'), website: text('website') }
  try {
    const payload = await getPayload({ config: await config })
    return await processEnquiry(payload, input, { ip: await clientAddress() })
  } catch (error) {
    // Log the kind of failure only, never what the visitor typed.
    console.error('Enquiry could not be stored:', error instanceof Error ? error.name : 'unknown error')
    return {
      ok: false,
      errors: { form: 'We could not send your enquiry just now. Please try again in a minute, or call us.' },
      values: { name: input.name, phone: input.phone, area: toBodyArea(input.area), message: input.message, consent: input.consent === 'on' },
    }
  }
}

/** Shape used by useActionState so the form also works without JavaScript. */
export async function enquiryAction(_previous: EnquiryResult | null, formData: FormData): Promise<EnquiryResult> {
  return submitEnquiry(formData)
}
