// Runs a command against the Vercel production resources (Neon + Blob) from .env.vercel.
// Usage: node scripts/with-prod-env.mjs npx payload migrate
import { spawnSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import { parse } from 'dotenv'

const prod = parse(readFileSync('.env.vercel'))
const env = {
  ...process.env,
  DATABASE_URL: prod.DATABASE_URL_UNPOOLED || prod.DATABASE_URL,
  BLOB_READ_WRITE_TOKEN: prod.BLOB_READ_WRITE_TOKEN,
  PAYLOAD_NO_PUSH: '1',
}
const [cmd, ...args] = process.argv.slice(2)
const r = spawnSync(cmd, args, { env, stdio: 'inherit', shell: true })
process.exit(r.status ?? 1)
