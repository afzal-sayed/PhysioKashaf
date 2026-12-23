import { defineConfig, devices } from '@playwright/test'

import 'dotenv/config'

/**
 * Browser tests send enquiries and fill in placeholders, so they get their own database (created on
 * first use), port and build folder. The development server and its data are never touched.
 */
function testDatabase() {
  if (process.env.E2E_DATABASE_URL) return process.env.E2E_DATABASE_URL
  if (!process.env.DATABASE_URL) throw new Error('Set DATABASE_URL in .env before running the browser tests.')
  const url = new URL(process.env.DATABASE_URL)
  if (!url.pathname.endsWith('_e2e')) url.pathname += '_e2e'
  return url.toString()
}
process.env.DATABASE_URL = testDatabase()

const PORT = 3100
const baseURL = `http://localhost:${PORT}`

export default defineConfig({
  testDir: './tests/e2e',
  globalSetup: './tests/e2e/global-setup.ts',
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  /* GitHub runners have few cores: two at a time. */
  workers: process.env.CI ? 2 : undefined,
  reporter: process.env.CI ? 'github' : 'html',
  use: {
    baseURL,

    trace: 'on-first-retry',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
  ],
  webServer: {
    command: `npm run dev -- --port ${PORT}`,
    env: { DATABASE_URL: process.env.DATABASE_URL, SITE_URL: baseURL, NEXT_DIST_DIR: '.next-e2e' },
    reuseExistingServer: true,
    url: baseURL,
    // A fresh machine compiles the page and creates the database tables first.
    timeout: 180_000,
  },
})
