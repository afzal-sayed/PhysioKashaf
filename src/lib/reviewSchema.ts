export type ReviewInput = { name?: string; text?: string; service?: string; consent?: string; website?: string }
export type ReviewValues = { name: string; text: string; service: string; consent: boolean }

export const MAX_REVIEW = 600
const MIN_REVIEW = 15

export const reviewValues = (input: ReviewInput): ReviewValues => ({
  name: (input.name ?? '').trim(),
  text: (input.text ?? '').trim(),
  service: (input.service ?? '').trim(),
  consent: input.consent === 'on' || input.consent === 'true',
})

/** What is wrong with each field, in words. The server decides; nothing wrong gives an empty object. */
export function reviewErrors({ name, text, consent }: ReviewValues) {
  const errors: Record<string, string> = {}
  if (name.length < 2) errors.name = 'Please enter the name to show, for example a first name and initial.'
  else if (name.length > 60) errors.name = 'Please use 60 characters or fewer.'
  if (text.length < MIN_REVIEW) errors.text = `Please write at least ${MIN_REVIEW} characters.`
  else if (text.length > MAX_REVIEW) errors.text = `Please use ${MAX_REVIEW} characters or fewer.`
  if (!consent) errors.consent = 'Please tick the box. We cannot publish your words without your agreement.'
  return errors
}
