// The build for a hosted site: bring its database up to date, then build the pages from it.
// Hosts set the addresses themselves. On your own computer only .env is read, not .env.local.
import 'dotenv/config'
import { spawnSync } from 'node:child_process'

function run(command, args, options) {
  const { status } = spawnSync(command, args, { stdio: ['ignore', 'inherit', 'inherit'], ...options })
  if (status !== 0) process.exit(status ?? 1)
}

// Some hosts give a second address that migrations must use, without connection pooling.
run(process.execPath, ['--no-deprecation', 'node_modules/payload/bin.js', 'migrate'], {
  env: { ...process.env, DATABASE_URL: process.env.MIGRATE_DATABASE_URL || process.env.DATABASE_URL },
})
run('npm run build', [], { shell: true })
