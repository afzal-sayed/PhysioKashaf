import { getPayload } from 'payload'

import config from '../../src/payload.config'
import { seedPlaceholders } from '../../src/seed/placeholder'

export default async function globalSetup() {
  const payload = await getPayload({ config: await config })
  await seedPlaceholders(payload)
}
