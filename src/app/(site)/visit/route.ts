import { getPayload } from 'payload'

import { countVisit } from '@/lib/visits'
import config from '@/payload.config'

const ROBOT = /bot|crawl|spider|slurp|preview|headless|lighthouse/i

/** Counts one page opening. Reads the address of the page; never stores anything about the visitor. */
export async function POST(request: Request) {
  const h = request.headers
  const path = await request.text()
  const skip =
    path.length > 300 ||
    (h.get('sec-fetch-site') ?? 'same-origin') !== 'same-origin' ||
    h.get('sec-gpc') === '1' ||
    h.get('dnt') === '1' ||
    ROBOT.test(h.get('user-agent') ?? 'bot') ||
    // Staff looking at their own site.
    /(^|;\s*)payload-token=/.test(h.get('cookie') ?? '')
  if (!skip) {
    try {
      await countVisit(await getPayload({ config: await config }), path)
    } catch (error) {
      console.error('Visit not counted:', error instanceof Error ? error.name : 'unknown error')
    }
  }
  return new Response(null, { status: 204 })
}
