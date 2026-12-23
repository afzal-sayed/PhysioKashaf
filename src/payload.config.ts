import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import path from 'path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'
import sharp from 'sharp'

import { Users } from './collections/Users'
import { Media } from './collections/Media'
import { Services } from './collections/Services'
import { Posts } from './collections/Posts'
import { Videos } from './collections/Videos'
import { Faqs } from './collections/Faqs'
import { Enquiries } from './collections/Enquiries'
import { EnquiryAttempts } from './collections/EnquiryAttempts'
import { ensureOwner } from './hooks/owner'
import { Practice } from './globals/Practice'
import { HomePage } from './globals/HomePage'
import { Portfolio } from './globals/Portfolio'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  collections: [Users, Media, Services, Posts, Videos, Faqs, Enquiries, EnquiryAttempts],
  globals: [Practice, HomePage, Portfolio],
  onInit: ensureOwner,
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URL || '',
    },
  }),
  sharp,
  plugins: [],
})
