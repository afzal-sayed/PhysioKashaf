import { withPayload } from '@payloadcms/next/withPayload'
import type { NextConfig } from 'next'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(__filename)

const nextConfig: NextConfig = {
  // Browser tests run beside the development server, so they build into their own folder.
  distDir: process.env.NEXT_DIST_DIR || '.next',
  // The Docker image runs the standalone server; `npm start` does not need it.
  output: process.env.BUILD_STANDALONE ? 'standalone' : undefined,
  // Written into the code at build time: see src/lib/content.ts.
  env: { CONTENT_CACHE_KEY: Date.now().toString(36) },
  images: {
    qualities: [70, 75],
    formats: ['image/avif', 'image/webp'],
    localPatterns: [{ pathname: '/api/media/file/**' }, { pathname: '/img/**' }],
  },
  webpack: (webpackConfig) => {
    webpackConfig.resolve.extensionAlias = {
      '.cjs': ['.cts', '.cjs'],
      '.js': ['.ts', '.tsx', '.js', '.jsx'],
      '.mjs': ['.mts', '.mjs'],
    }

    return webpackConfig
  },
  turbopack: {
    root: path.resolve(dirname),
  },
}

export default withPayload(nextConfig, { devBundleServerPackages: false })
