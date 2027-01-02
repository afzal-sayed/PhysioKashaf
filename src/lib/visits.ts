import { sql } from '@payloadcms/db-postgres'
import type { Payload } from 'payload'

import { dayInIndia } from './notice'
import { publicPages } from './publicPages'

type Database = { drizzle: { execute: (query: ReturnType<typeof sql>) => Promise<unknown> } }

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
