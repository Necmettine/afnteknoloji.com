// Creates the local development admin from DEV_ADMIN_* in .env. Never run against production.
import 'dotenv/config'
import { getPayload } from 'payload'
import config from '../src/payload.config'

const payload = await getPayload({ config })
const email = process.env.DEV_ADMIN_EMAIL!
const existing = await payload.count({ collection: 'users', where: { email: { equals: email } } })
if (!existing.totalDocs) {
  await payload.create({
    collection: 'users',
    data: { email, password: process.env.DEV_ADMIN_PASSWORD!, name: 'Geliştirici', roles: ['admin'] },
  })
}
console.log('dev admin ready:', email)
process.exit(0)
