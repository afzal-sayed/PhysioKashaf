import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { s3Storage } from '@payloadcms/storage-s3'
import path from 'path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'
import sharp from 'sharp'

import { Users } from './collections/Users'
import { Media } from './collections/Media'
import { Services } from './collections/Services'
import { Posts } from './collections/Posts'
import { Videos } from './collections/Videos'
import { Categories } from './collections/Categories'
import { Pages } from './collections/Pages'
import { PageViews } from './collections/PageViews'
import { Reviews } from './collections/Reviews'
import { SocialPosts } from './collections/SocialPosts'
import { Faqs } from './collections/Faqs'
import { Enquiries } from './collections/Enquiries'
import { EnquiryAttempts } from './collections/EnquiryAttempts'
import { ensureOwner } from './hooks/owner'
import { Menu } from './globals/Menu'
import { Practice } from './globals/Practice'
import { HomePage } from './globals/HomePage'
import { Portfolio } from './globals/Portfolio'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  admin: {
    user: Users.slug,
    // The usual picture comes from gravatar.com, which would be sent a code made from each staff email.
    avatar: 'default',
    components: { beforeDashboard: ['/components/admin/Overview#Overview'] },
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  collections: [Users, Media, Pages, Services, Posts, Categories, Videos, SocialPosts, Reviews, Faqs, Enquiries, EnquiryAttempts, PageViews],
  globals: [Practice, Menu, HomePage, Portfolio],
  onInit: ensureOwner,
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: postgresAdapter({
    // Hosted databases change only through these. Development and test databases update themselves.
    migrationDir: path.resolve(dirname, 'migrations'),
    pool: {
      connectionString: process.env.DATABASE_URL || '',
      // Vercel runs many small copies of the server; together they must not use up the database's connections.
      max: process.env.VERCEL ? 3 : undefined,
    },
  }),
  sharp,
  plugins: [
    // Photos go to the local media folder unless a storage bucket is set. Hosts such as Vercel do not keep local files.
    s3Storage({
      enabled: Boolean(process.env.S3_BUCKET),
      // Same database columns with and without a bucket, so one code base fits every database.
      alwaysInsertFields: true,
      collections: { media: true },
      bucket: process.env.S3_BUCKET || '',
      config: {
        endpoint: process.env.S3_ENDPOINT,
        region: process.env.S3_REGION,
        credentials: { accessKeyId: process.env.S3_ACCESS_KEY_ID || '', secretAccessKey: process.env.S3_SECRET_ACCESS_KEY || '' },
        // Supabase and other S3-compatible services: bucket in the path, and no newer checksum headers.
        forcePathStyle: true,
        requestChecksumCalculation: 'WHEN_REQUIRED',
        responseChecksumValidation: 'WHEN_REQUIRED',
      },
    }),
  ],
})
