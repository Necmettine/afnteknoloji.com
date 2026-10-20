// Compares the imported Payload data with the Laravel dump: counts, totals and a few spot checks.
//   npx payload run scripts/migrate/verify.ts
import 'dotenv/config'

import { getPayload } from 'payload'

import config from '../../src/payload.config'
import { readDump, translations } from './dump'

const payload = await getPayload({ config })
const t = readDump(process.env.MIGRATE_DUMP || '../_yedek-2026-10-20/db.sql.gz')

const count = async (collection: any) => (await payload.count({ collection, overrideAccess: true })).totalDocs
let failures = 0
const check = (label: string, expected: unknown, actual: unknown) => {
  const ok = JSON.stringify(expected) === JSON.stringify(actual)
  if (!ok) failures++
  console.log(`${ok ? 'OK  ' : 'FAIL'} ${label}: expected ${JSON.stringify(expected)}, got ${JSON.stringify(actual)}`)
}

check('pages', t.pages.length, await count('pages'))
check('products', t.products.length, await count('products'))
check('variants', t.product_variants.length, await count('product-variants'))
check('dealers', t.dealers.length, await count('dealers'))
check('active dealers', t.dealers.filter((d) => d.is_active).length, (await payload.count({ collection: 'dealers', where: { isActive: { equals: true } } })).totalDocs)
check('certificates', t.certificates.length, await count('certificates'))
check('categories', t.categories.length, await count('categories'))
check('forms', t.form_builder_forms.length, await count('forms'))
check('submissions', t.form_builder_submissions.length, await count('form-submissions'))
check('orders', t.orders.length, await count('orders'))
check('subscribers', t.subscriptions.length, await count('subscribers'))
check('redirects', t.redirects.filter((r) => r.enabled).length, await count('redirects'))

const orders = await payload.find({ collection: 'orders', limit: 1000, depth: 0, overrideAccess: true })
const sum = (rows: any[], key: string) => Math.round(rows.reduce((a, r) => a + Number(r[key] ?? 0), 0) * 100) / 100
check('order total sum', sum(t.orders, 'total'), sum(orders.docs, 'total'))
check('order item rows', t.order_items.length, orders.docs.reduce((a, o: any) => a + (o.items?.length ?? 0), 0))
check(
  'order numbers',
  t.orders.map((o) => o.number).sort(),
  orders.docs.map((o: any) => o.number).sort(),
)
const firstOld = [...t.orders].sort((a, b) => Number(a.id) - Number(b.id))[0]
const firstNew: any = orders.docs.find((o: any) => o.number === firstOld.number)
check('first order createdAt', new Date(String(firstOld.created_at).replace(' ', 'T') + 'Z').toISOString(), firstNew?.createdAt)
check('first order status', firstOld.status, firstNew?.status)

const byStatus = (rows: any[]) => Object.fromEntries(Object.entries(rows.reduce((a: any, r) => ((a[r.status] = (a[r.status] ?? 0) + 1), a), {})).sort())
check('order status mix', byStatus(t.orders), byStatus(orders.docs))

// Localized content: every page has both locales' title and blocks.
for (const p of t.pages) {
  const title = translations(p.title)
  const blocks = translations(p.blocks)
  for (const locale of ['tr', 'en'] as const) {
    const doc: any = (
      await payload.find({ collection: 'pages', locale, where: { placeholder: { equals: p.placeholder } }, depth: 0, limit: 1 })
    ).docs[0]
    const expected = Array.isArray(blocks[locale]) ? blocks[locale].length : 0
    if (doc?.title !== title[locale] || (doc?.layout?.length ?? 0) !== expected) {
      check(`page ${p.placeholder} ${locale}`, { title: title[locale], blocks: expected }, { title: doc?.title, blocks: doc?.layout?.length ?? 0 })
    }
  }
}

const product: any = (await payload.find({ collection: 'products', locale: 'en', limit: 1, sort: '_order', depth: 0 })).docs[0]
check('first product EN name', translations(t.products.sort((a, b) => Number(a.order_column) - Number(b.order_column))[0].name).en, product?.name)

const settings: any = await payload.findGlobal({ slug: 'settings', depth: 0 })
check('settings phone', '44 44 164', settings.general?.phone)
check('order recipients', 4, settings.email?.orders?.length)

const menus: any = await payload.findGlobal({ slug: 'menus', depth: 0 })
check('tr header-left roots', t.menus.filter((m) => m.location === 'header_left' && m.locale === 'tr' && !m.parent_id).length, menus.headerLeft?.length)

console.log(failures ? `\n${failures} check(s) failed` : '\nall checks passed')
process.exit(failures ? 1 : 0)
