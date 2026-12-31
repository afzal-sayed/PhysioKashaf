// Fails when a collection or global changed without a migration. Never connects to a database.
import { spawnSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('..', import.meta.url))
const dir = path.join(root, 'src/migrations')
const indexFile = path.join(dir, 'index.ts')

const dirExisted = fs.existsSync(dir)
const before = new Set(dirExisted ? fs.readdirSync(dir) : [])
const index = before.has('index.ts') ? fs.readFileSync(indexFile) : null

// Payload writes a migration only if something changed. After a rename it asks a question,
// so input is closed and there is a time limit.
const run = spawnSync(
  process.execPath,
  ['--no-deprecation', 'node_modules/payload/bin.js', 'migrate:create', 'drift_check', '--skip-empty'],
  {
    cwd: root,
    // In production mode Payload writes no other files, such as the types.
    env: { ...process.env, NODE_ENV: 'production' },
    stdio: ['ignore', 'inherit', 'inherit'],
    timeout: 120_000,
    killSignal: 'SIGKILL',
  },
)

// Whatever happened, leave the folder as it was.
const added = fs.existsSync(dir) ? fs.readdirSync(dir).filter((name) => !before.has(name)) : []
for (const name of added) fs.rmSync(path.join(dir, name))
if (index) fs.writeFileSync(indexFile, index)
if (!dirExisted) fs.rmSync(dir, { recursive: true, force: true })

if (run.status !== 0) {
  console.error('The migration check could not finish.', run.error?.message ?? '')
  console.error('If it asked a question above, run: npm run payload migrate:create <name>')
  process.exit(1)
}
if (added.length) {
  console.error('The database changed without a migration. Run: npm run payload migrate:create <name>')
  process.exit(1)
}
