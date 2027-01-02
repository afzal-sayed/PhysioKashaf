import { getPayload } from 'payload'

import { countVisit, isVisitor } from '@/lib/visits'
import config from '@/payload.config'

/** Counts one page opening. Reads the address of the page; never stores anything about the visitor. */
export async function POST(request: Request) {
  const path = await request.text()
  if (path.length <= 300 && isVisitor(request.headers)) {
    try {
      await countVisit(await getPayload({ config: await config }), path)
    } catch (error) {
      console.error('Visit not counted:', error instanceof Error ? error.name : 'unknown error')
    }
  }
  return new Response(null, { status: 204 })
}
