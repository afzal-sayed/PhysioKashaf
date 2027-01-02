import { sql } from '@payloadcms/db-postgres'
import type { Payload } from 'payload'

import { dayInIndia } from './notice'
import { publicPages } from './publicPages'

type Database = { drizzle: { execute: (query: ReturnType<typeof sql>) => Promise<unknown> } }

const ROBOT = /bot|crawl|spider|slurp|preview|headless|lighthouse/i

/** Whether a request comes from a person reading this site who has not asked to be left out. */
export const isVisitor = (headers: Headers) =>
  (headers.get('sec-fetch-site') ?? 'same-origin') === 'same-origin' &&
  headers.get('sec-gpc') !== '1' &&
  headers.get('dnt') !== '1' &&
  !ROBOT.test(headers.get('user-agent') ?? 'bot') &&
  // Staff looking at their own site are not visitors.
  !/(^|;\s*)payload-token=/.test(headers.get('cookie') ?? '')

/**
 * Adds one to today's number for a page. Only real public pages count, so nothing a visitor
 * sends is ever stored. One statement, so visits at the same moment are all counted.
 */
export async function countVisit(payload: Payload, path: string, at = new Date()) {
  if (!(await publicPages()).some((p) => p.path === path)) return false
  await (payload.db as unknown as Database).drizzle.execute(
    sql`INSERT INTO page_views (day, path, views) VALUES (${dayInIndia(at)}, ${path}, 1)
        ON CONFLICT (day, path) DO UPDATE SET views = page_views.views + 1`,
  )
  return true
}
