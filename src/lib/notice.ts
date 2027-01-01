import type { Practice } from '@/payload-types'

export type NoticeContent = NonNullable<Practice['notice']>

const indianDay = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata', year: 'numeric', month: '2-digit', day: '2-digit' })

/** The day in India as 2027-03-10, so days can be compared as text. */
export const dayInIndia = (date: string | Date) => indianDay.format(new Date(date))

/** Whether the notice shows now. It counts whole days in India, the last one included. */
export function noticeShows(notice: NoticeContent | null | undefined, now = new Date()) {
  if (!notice?.text?.trim()) return false
  const today = dayInIndia(now)
  return !(notice.from && today < dayInIndia(notice.from)) && !(notice.until && today > dayInIndia(notice.until))
}
