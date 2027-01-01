import { withPayload } from '@payloadcms/next/withPayload'
import type { NextConfig } from 'next'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(__filename)

// On Vercel the site's own address is known, so SITE_URL is needed only once it has a domain.
const vercelAddress = process.env.VERCEL_PROJECT_PRODUCTION_URL
const siteUrl = process.env.SITE_URL || (vercelAddress ? `https://${vercelAddress}` : '')

const development = process.env.NODE_ENV !== 'production'

/**
 * What a page may load. Pages are built ahead of time, so inline scripts cannot carry a one-time
 * code and stay allowed; files from other sites are refused.
 */
const contentPolicy = [
  "default-src 'self'",
  // React's error messages in development need eval.
  `script-src 'self' 'unsafe-inline'${development ? " 'unsafe-eval'" : ''}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  "media-src 'self' blob:",
  // Development reloads pages over a web socket.
  `connect-src 'self'${development ? ' ws:' : ''}`,
  // Videos may come from any https address chosen in the admin.
  "frame-src 'self' https:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'self'",
].join('; ')

const securityHeaders = [
  { key: 'Content-Security-Policy', value: contentPolicy },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=()' },
]

const nextConfig: NextConfig = {
  poweredByHeader: false,
  headers: async () => [{ source: '/:path*', headers: securityHeaders }],
  // Browser tests run beside the development server, so they build into their own folder.
  distDir: process.env.NEXT_DIST_DIR || '.next',
  // The Docker image runs the standalone server; `npm start` does not need it.
  output: process.env.BUILD_STANDALONE ? 'standalone' : undefined,
  // Written into the code at build time: see src/lib/content.ts.
  // SITE_URL is kept with it so that pages refreshed later use the same address as the built ones.
  env: { CONTENT_CACHE_KEY: Date.now().toString(36), SITE_URL: siteUrl },
  // Titles, canonical links and previews always arrive in <head>, whoever asks for the page.
  htmlLimitedBots: /.*/,
  images: {
    qualities: [70, 75],
    formats: ['image/avif', 'image/webp'],
    localPatterns: [{ pathname: '/api/media/file/**' }, { pathname: '/img/**' }],
  },
  turbopack: {
    root: path.resolve(dirname),
  },
}

export default withPayload(nextConfig, { devBundleServerPackages: false })
