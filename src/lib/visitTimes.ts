/** When a visitor would like to come. A wish, not a booking: staff confirm the time. */
export const VISIT_DAYS = [
  { value: 'monday', label: 'Monday' },
  { value: 'tuesday', label: 'Tuesday' },
  { value: 'wednesday', label: 'Wednesday' },
  { value: 'thursday', label: 'Thursday' },
  { value: 'friday', label: 'Friday' },
  { value: 'saturday', label: 'Saturday' },
  { value: 'sunday', label: 'Sunday' },
] as const

export const VISIT_TIMES = [
  { value: 'morning', label: 'Morning' },
  { value: 'afternoon', label: 'Afternoon' },
  { value: 'evening', label: 'Evening' },
] as const

export type VisitDay = (typeof VISIT_DAYS)[number]['value']
export type VisitTime = (typeof VISIT_TIMES)[number]['value']

export const toVisitDay = (value?: string | null): VisitDay | undefined => VISIT_DAYS.find((d) => d.value === value)?.value
export const toVisitTime = (value?: string | null): VisitTime | undefined => VISIT_TIMES.find((t) => t.value === value)?.value
