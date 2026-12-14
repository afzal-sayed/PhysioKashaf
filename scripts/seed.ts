import 'dotenv/config'
import { getPayload } from 'payload'

import config from '../src/payload.config'
import { seedPlaceholders } from '../src/seed/placeholder'

const payload = await getPayload({ config: await config })
await seedPlaceholders(payload)
console.log('Placeholder content is in place.')
process.exit(0)
