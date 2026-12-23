/** The places on the body map, also offered in the booking form. The value is what is stored. */
export const BODY_AREAS = [
  { value: 'neck', label: 'Neck' },
  { value: 'shoulder', label: 'Shoulder' },
  { value: 'upper-back', label: 'Upper back' },
  { value: 'lower-back', label: 'Lower back' },
  { value: 'elbow', label: 'Elbow' },
  { value: 'wrist', label: 'Wrist' },
  { value: 'hip', label: 'Hip' },
  { value: 'knee', label: 'Knee' },
  { value: 'ankle', label: 'Ankle' },
  { value: 'other', label: 'Somewhere else, or more than one place' },
] as const

export type BodyArea = (typeof BODY_AREAS)[number]['value']

export const toBodyArea = (value?: string | null): BodyArea | undefined => BODY_AREAS.find((a) => a.value === value)?.value

const KEY = 'booking-area'

/**
 * Carries the joint chosen on the body map to the booking form. It stays in this browser tab:
 * a web address would put it in server logs and browsing history.
 */
export function rememberArea(label: string) {
  try {
    sessionStorage.setItem(KEY, BODY_AREAS.find((a) => a.label === label)?.value ?? '')
  } catch {
    // Storage is blocked: the visitor can still choose the area in the form.
  }
}

/** The remembered joint, once. */
export function takeArea(): BodyArea | undefined {
  try {
    const value = sessionStorage.getItem(KEY)
    sessionStorage.removeItem(KEY)
    return toBodyArea(value)
  } catch {
    return undefined
  }
}
