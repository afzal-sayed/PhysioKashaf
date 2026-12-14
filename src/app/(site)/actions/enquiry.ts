'use server'

import { headers } from 'next/headers.js'
import { getPayload } from 'payload'

import config from '@/payload.config'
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
  const payload = await getPayload({ config: await config })
  const text = (key: string) => {
    const v = formData.get(key)
    return typeof v === 'string' ? v : ''
  }
  return processEnquiry(
    payload,
    { name: text('name'), phone: text('phone'), message: text('message'), consent: text('consent'), website: text('website') },
    { ip: await clientAddress() },
  )
}

/** Shape used by useActionState so the form also works without JavaScript. */
export async function enquiryAction(_previous: EnquiryResult | null, formData: FormData): Promise<EnquiryResult> {
  return submitEnquiry(formData)
}
