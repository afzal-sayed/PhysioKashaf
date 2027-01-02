'use server'

import { getPayload } from 'payload'

import config from '@/payload.config'
import { clientAddress } from '@/lib/clientAddress'
import { processReview, type ReviewResult } from '@/lib/review'
import { reviewValues } from '@/lib/reviewSchema'

/** Takes the previous answer first, as useActionState passes it, so the form also works without JavaScript. */
export async function reviewAction(_previous: ReviewResult | null, formData: FormData): Promise<ReviewResult> {
  const text = (key: string) => {
    const v = formData.get(key)
    return typeof v === 'string' ? v : ''
  }
  const input = { name: text('name'), text: text('text'), service: text('service'), consent: text('consent'), website: text('website') }
  try {
    return await processReview(await getPayload({ config: await config }), input, { ip: await clientAddress() })
  } catch (error) {
    // Log the kind of failure only, never what the visitor typed.
    console.error('Review could not be stored:', error instanceof Error ? error.name : 'unknown error')
    return { ok: false, errors: { form: 'We could not send your review just now. Please try again in a minute.' }, values: reviewValues(input) }
  }
}
