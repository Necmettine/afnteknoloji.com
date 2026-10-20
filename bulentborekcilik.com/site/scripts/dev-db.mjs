// Local Postgres for development (no Docker on this machine). Data lives in .devdb/.
import EmbeddedPostgres from 'embedded-postgres'
import { existsSync } from 'node:fs'

const pg = new EmbeddedPostgres({
  databaseDir: './.devdb',
  user: 'bulent',
  password: 'bulent',
  port: 54329,
  persistent: true,
  initdbFlags: ['--locale=C', '--encoding=UTF8'],
})

if (!existsSync('./.devdb/PG_VERSION')) await pg.initialise()
await pg.start()
try {
  await pg.createDatabase('bulent')
} catch {}
console.log('dev db: postgres://bulent:bulent@127.0.0.1:54329/bulent')
process.on('SIGINT', async () => {
  await pg.stop()
  process.exit(0)
})
