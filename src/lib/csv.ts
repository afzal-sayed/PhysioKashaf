import type { Enquiry } from '@/payload-types'

import { BODY_AREAS } from './bodyAreas'
import { ENQUIRY_STATUSES } from './enquiryStatus'
import { formatIndianTime } from './format'
import { VISIT_DAYS, VISIT_TIMES } from './visitTimes'

const label = (list: readonly { value: string; label: string }[], value?: string | null) => list.find((o) => o.value === value)?.label ?? ''

/** A visitor's text must not run as a formula when the file is opened in a spreadsheet. */
const cell = (value: string) => `"${(/^[=+\-@\t\r]/.test(value) ? `'${value}` : value).replace(/"/g, '""')}"`

/** Without the country code, so that the spreadsheet keeps the number as text. */
const phone = (value: string) => value.replace(/^\+91(\d{5})(\d{5})$/, '$1 $2')

const columns: [string, (e: Enquiry) => string][] = [
  ['Received', (e) => formatIndianTime(e.createdAt)],
  ['Name', (e) => e.name],
  ['Phone', (e) => phone(e.phone)],
  ['Where it hurts', (e) => label(BODY_AREAS, e.area)],
  ['Preferred day', (e) => label(VISIT_DAYS, e.day)],
  ['Preferred time', (e) => label(VISIT_TIMES, e.time)],
  ['Message', (e) => e.message],
  ['Status', (e) => label(ENQUIRY_STATUSES, e.status)],
  ['Notes', (e) => e.notes ?? ''],
]

/** All enquiries as a file for Excel or Google Sheets. The first character tells Excel that the text is UTF-8. */
export const enquiriesCsv = (enquiries: Enquiry[]) =>
  '\uFEFF' + [columns.map(([name]) => cell(name)), ...enquiries.map((e) => columns.map(([, read]) => cell(read(e))))].map((r) => r.join(',')).join('\r\n')
