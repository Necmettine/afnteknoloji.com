// One-shot import of the Laravel/Filament site (mysqldump + storage files) into Payload.
// Run against an EMPTY database:  npx payload run scripts/migrate/index.ts
// Inputs (defaults are the 20.10.2026 backup):
//   MIGRATE_DUMP   path to db.sql.gz
//   MIGRATE_FILES  path to the extracted `shared/storage/app` folder
import 'dotenv/config'

import {
  convertHTMLToLexical,
  EXPERIMENTAL_TableFeature,
  editorConfigFactory,
} from '@payloadcms/richtext-lexical'
import { JSDOM } from 'jsdom'
import { existsSync, statSync } from 'node:fs'
import path from 'node:path'
import { randomBytes } from 'node:crypto'
import { getPayload, type Field, type Payload } from 'payload'

import config from '../../src/payload.config'
import { filamentBlockMap, pageBlocks } from '../../src/blocks'
import { readDump, json, translations, type Row } from './dump'

const DUMP = process.env.MIGRATE_DUMP || '../_yedek-2026-10-20/db.sql.gz'
const FILES = process.env.MIGRATE_FILES || '../_yedek-2026-10-20/files/shared/storage/app'

type Id = number | string
type Locale = 'tr' | 'en'
const LOCALES: Locale[] = ['tr', 'en']

const log = (...args: unknown[]) => console.log(`[${new Date().toISOString().slice(11, 19)}]`, ...args)
const date = (v: unknown) => (v ? new Date(String(v).replace(' ', 'T') + 'Z').toISOString() : undefined)
const byOrder = (a: Row, b: Row) => Number(a.order_column ?? 0) - Number(b.order_column ?? 0) || Number(a.id) - Number(b.id)

const payload: Payload = await getPayload({ config })
const t = readDump(DUMP)

if ((await payload.count({ collection: 'pages' })).totalDocs > 0) {
  throw new Error('Database is not empty; the migration only runs on a fresh schema.')
}

const map = {
  folders: new Map<number, Id>(),
  media: new Map<number, Id>(),
  users: new Map<number, Id>(),
  categories: new Map<number, Id>(),
  products: new Map<number, Id>(),
  variants: new Map<number, Id>(),
  dealers: new Map<number, Id>(),
  forms: new Map<number, Id>(),
  pages: new Map<number, Id>(),
}
const missing: string[] = []

// ---------------------------------------------------------------- rich text
// Same features as the site's editor (src/payload.config.ts), tables included.
const editorConfig = await editorConfigFactory.fromFeatures({
  config: payload.config,
  features: ({ defaultFeatures }) => [...defaultFeatures, EXPERIMENTAL_TableFeature()],
})

async function html(value: unknown): Promise<any> {
  if (value == null) return null
  let source = String(value).trim()
  if (!source || source === '<p></p>') return null
  // Plain text (e.g. the EN nutrition cells): keep its line breaks, as the old view printed them.
  if (!source.startsWith('<')) source = `<p>${source.replace(/\r?\n/g, '<br>')}</p>`
  return convertHTMLToLexical({ editorConfig, html: source, JSDOM })
}

// ---------------------------------------------------------------- media
async function upload(file: string, data: Record<string, unknown>, collection: 'media' | 'private-files' = 'media') {
  if (!existsSync(file) || statSync(file).size === 0) {
    missing.push(`${existsSync(file) ? 'empty' : 'missing'} file: ${file}`)
    return null
  }
  try {
    const doc = await payload.create({ collection, data: data as any, filePath: file })
    return doc.id
  } catch (error) {
    missing.push(`upload failed: ${file} (${(error as Error).message})`)
    return null
  }
}

function mediaRef(value: unknown): Id | null {
  if (value == null || value === '') return null
  const m = /^media-library-item:(\d+)$/.exec(String(value))
  if (!m) return null
  const id = map.media.get(Number(m[1]))
  if (id == null) missing.push(String(value))
  return id ?? null
}

async function importMedia() {
  for (const folder of [...t.filament_media_library_folders].sort((a, b) => Number(a.id) - Number(b.id))) {
    const doc = await payload.create({
      collection: 'payload-folders',
      data: { name: String(folder.name), folder: folder.parent_id ? map.folders.get(Number(folder.parent_id)) : null } as any,
    })
    map.folders.set(Number(folder.id), doc.id)
  }

  for (const item of t.filament_media_library) {
    const file = t.media
      .filter((m) => m.model_type === 'media_item' && Number(m.model_id) === Number(item.id))
      .sort((a, b) => Number(b.id) - Number(a.id))[0]
    if (!file) {
      missing.push(`media item ${item.id} has no file row`)
      continue
    }
    const id = await upload(path.join(FILES, 'public/media/media_item', String(item.id), String(file.id), String(file.file_name)), {
      // MediaData fell back to the media's name (e.g. "Online-Borek-Sparisi-1") when no alt was set.
      alt: item.alt_text || file.name || null,
      folder: item.folder_id ? map.folders.get(Number(item.folder_id)) : null,
    })
    if (id != null) map.media.set(Number(item.id), id)
  }
  log('media', map.media.size, '/', t.filament_media_library.length, 'folders', map.folders.size)
}

// ---------------------------------------------------------------- block data
type Ctx = { blockType?: string }

async function convert(fields: Field[], data: any, ctx: Ctx): Promise<Record<string, unknown>> {
  const out: Record<string, unknown> = {}
  const source = data && typeof data === 'object' && !Array.isArray(data) ? data : {}

  for (const field of fields) {
    if (field.type === 'tabs') {
      for (const tab of field.tabs) {
        if ('name' in tab && tab.name) out[tab.name] = await convert(tab.fields, source[tab.name], ctx)
        else Object.assign(out, await convert(tab.fields, source, ctx))
      }
      continue
    }
    if (!('name' in field) || !field.name) {
      if ('fields' in field) Object.assign(out, await convert(field.fields, source, ctx))
      continue
    }

    const value = source[field.name]
    if (value === undefined) continue

    switch (field.type) {
      case 'upload': {
        out[field.name] = field.hasMany
          ? (Array.isArray(value) ? value : [value]).map(mediaRef).filter((v) => v != null)
          : mediaRef(value)
        break
      }
      case 'relationship': {
        const target = Array.isArray(field.relationTo) ? field.relationTo[0] : field.relationTo
        const lookup =
          target === 'forms' ? map.forms : target === 'products' ? map.products : target === 'categories' ? map.categories : target === 'pages' ? map.pages : null
        const resolve = (v: unknown) => (v == null || v === '' ? null : (lookup?.get(Number(v)) ?? null))
        out[field.name] = field.hasMany
          ? (Array.isArray(value) ? value : [value]).map(resolve).filter((v) => v != null)
          : resolve(value)
        break
      }
      case 'richText':
        out[field.name] = await html(value)
        break
      case 'array': {
        const rows = Array.isArray(value) ? await Promise.all(value.map((row) => convert(field.fields, row, ctx))) : []
        // A row whose required file is gone (e.g. the 0-byte upload on the old site) cannot be saved.
        const requiredUploads = field.fields.filter((f) => f.type === 'upload' && f.required).map((f) => (f as any).name)
        out[field.name] = rows.filter((row, i) => {
          const broken = requiredUploads.find((name) => row[name] == null)
          if (broken) missing.push(`dropped ${ctx.blockType}.${field.name}[${i}] (no ${broken})`)
          return !broken
        })
        break
      }
      case 'group':
        out[field.name] = await convert(field.fields, value, ctx)
        break
      case 'number':
        out[field.name] = value === null || value === '' ? null : Number(value)
        break
      case 'checkbox':
        out[field.name] = value === null ? null : Boolean(value)
        break
      default:
        out[field.name] = value
    }
  }
  return out
}

const isDeadMedia = (v: unknown) => {
  const m = /^media-library-item:(\d+)$/.exec(String(v ?? ''))
  return Boolean(m) && !map.media.has(Number(m![1]))
}

/**
 * The old EN pages still point at library items deleted when the TR images were replaced, so the
 * live site shows the placeholder there. Take the file at the same spot in the TR block instead.
 */
function patchDeadMedia(en: any, tr: any): any {
  if (typeof en === 'string') return isDeadMedia(en) && typeof tr === 'string' && !isDeadMedia(tr) ? tr : en
  if (Array.isArray(en)) return en.map((v, i) => patchDeadMedia(v, Array.isArray(tr) ? tr[i] : undefined))
  if (en && typeof en === 'object') {
    return Object.fromEntries(Object.entries(en).map(([k, v]) => [k, patchDeadMedia(v, tr?.[k])]))
  }
  return en
}

async function convertLayout(blocks: unknown, fallback?: unknown): Promise<any[]> {
  const list = (Array.isArray(blocks) ? blocks : []).map((block, i) => {
    const twin = Array.isArray(fallback) ? fallback[i] : undefined
    return twin?.type === block.type ? { ...block, data: patchDeadMedia(block.data, twin.data) } : block
  })
  const out: any[] = []
  for (const block of list) {
    const slug = filamentBlockMap[block.type]
    const config = pageBlocks.find((b) => b.slug === slug)
    if (!config) {
      missing.push(`unknown block ${block.type}`)
      continue
    }
    const data = await convert(config.fields, Array.isArray(block.data) ? {} : block.data, { blockType: slug })
    if (slug === 'videosVideoList' && Array.isArray(data.items)) {
      for (const item of data.items as any[]) item.type ??= 'youtube'
    }
    out.push({ blockType: slug, ...data })
  }
  return out
}

// ---------------------------------------------------------------- localized writes
/** Payload keeps one row id per array item across locales; copy the tr ids onto the en rows. */
function withIds(created: any, en: any): any {
  if (Array.isArray(en)) {
    return en.map((row, i) => {
      const merged = withIds(created?.[i], row)
      return merged && typeof merged === 'object' && created?.[i]?.id ? { ...merged, id: created[i].id } : merged
    })
  }
  if (en && typeof en === 'object') {
    return Object.fromEntries(Object.entries(en).map(([key, value]) => [key, withIds(created?.[key], value)]))
  }
  return en
}

async function createLocalized(collection: any, tr: Record<string, unknown>, en: Record<string, unknown> | null, extra: Record<string, unknown> = {}) {
  const doc = await payload.create({ collection, locale: 'tr', data: { ...tr, ...extra } as any, depth: 0 })
  if (en) {
    // A value missing in English falls back to Turkish, as the old site did.
    for (const [key, value] of Object.entries(tr)) if (en[key] == null && typeof value === 'string') en[key] = value
  }
  if (en && Object.keys(en).length) {
    await payload.update({ collection, id: doc.id, locale: 'en', data: withIds(doc, en), depth: 0 })
  }
  return doc
}

// ---------------------------------------------------------------- entities
async function importUsers() {
  const roleNames = Object.fromEntries(t.roles.map((r) => [Number(r.id), String(r.name)]))
  for (const admin of t.admins) {
    // Penta's developer account does not move over; their access ends with the old site.
    if (String(admin.email).endsWith('@pentayazilim.com')) continue
    const role = t.model_has_roles.find((r) => Number(r.model_id) === Number(admin.id))
    const doc = await payload.create({
      collection: 'users',
      data: {
        email: String(admin.email),
        name: String(admin.name),
        // Laravel bcrypt hashes cannot be reused: the user sets a new password via "Şifremi unuttum".
        password: randomBytes(24).toString('base64url'),
        roles: ['admin'],
      } as any,
    })
    map.users.set(Number(admin.id), doc.id)
    log('user', admin.email, role ? roleNames[Number(role.role_id)] : '')
  }
}

async function importCatalog() {
  for (const c of [...t.categories].sort(byOrder)) {
    const title = translations(c.title)
    const slug = translations(c.slug)
    const doc = await createLocalized('categories', { title: title.tr, slug: slug.tr, type: c.type }, { title: title.en, slug: slug.en })
    map.categories.set(Number(c.id), doc.id)
  }

  for (const p of [...t.products].sort(byOrder)) {
    const name = translations(p.name), slug = translations(p.slug), badge = translations(p.badge), desc = translations(p.description)
    const doc = await createLocalized(
      'products',
      { name: name.tr, slug: slug.tr, badge: badge.tr ?? null, description: desc.tr ?? null },
      { name: name.en, slug: slug.en, badge: badge.en ?? null, description: desc.en ?? null },
      { image: mediaRef(p.image), isBestSeller: Boolean(p.is_best_seller), isActive: Boolean(p.is_active) },
    )
    map.products.set(Number(p.id), doc.id)
  }

  for (const v of [...t.product_variants].sort(byOrder)) {
    const doc = await payload.create({
      collection: 'product-variants',
      data: {
        product: map.products.get(Number(v.product_id)),
        type: v.type,
        weight: v.weight,
        trays: v.trays,
        pieces: v.pieces,
        slices: v.slices,
        people: v.people,
        price: v.price,
        deposit: v.deposit,
        image: mediaRef(v.image),
        isActive: Boolean(v.is_active),
      } as any,
    })
    map.variants.set(Number(v.id), doc.id)
  }

  for (const d of [...t.dealers].sort(byOrder)) {
    const doc = await payload.create({
      collection: 'dealers',
      data: {
        name: d.name,
        phone: d.phone,
        email: d.email || null,
        province: d.province,
        district: d.district,
        address: d.address,
        latitude: Number(d.latitude),
        longitude: Number(d.longitude),
        image: d.image ? mediaRef(d.image) : null,
        isActive: Boolean(d.is_active),
      } as any,
    })
    map.dealers.set(Number(d.id), doc.id)
  }

  for (const c of [...t.certificates].sort(byOrder)) {
    const title = translations(c.title)
    const categories = t.categorizables
      .filter((x) => x.categorizable_type === 'certificate' && Number(x.categorizable_id) === Number(c.id))
      .map((x) => map.categories.get(Number(x.category_id)))
    await createLocalized('certificates', { title: title.tr }, { title: title.en }, {
      image: mediaRef(c.image),
      file: mediaRef(c.file),
      categories,
    })
  }

  for (const p of (t.posts ?? []).sort((a, b) => Number(a.id) - Number(b.id))) {
    const title = translations(p.title), slug = translations(p.slug), body = translations(p.body)
    const categories = t.categorizables
      .filter((x) => x.categorizable_type === 'post' && Number(x.categorizable_id) === Number(p.id))
      .map((x) => map.categories.get(Number(x.category_id)))
    await createLocalized(
      'posts',
      { title: title.tr, slug: slug.tr, body: await html(body.tr) },
      { title: title.en, slug: slug.en, body: await html(body.en) },
      { cover: mediaRef(p.cover), categories, publishedAt: date(p.published_at), _status: p.published_at ? 'published' : 'draft' },
    )
  }

  log('categories', map.categories.size, 'products', map.products.size, 'variants', map.variants.size, 'dealers', map.dealers.size, 'certificates', t.certificates.length, 'posts', t.posts?.length ?? 0)
}

const DATASET_TYPES: Record<string, string> = { countries: 'country', provinces: 'province', districts: 'district' }

async function formFields(schema: any, locale: Locale) {
  const out: any[] = []
  for (const section of schema?.sections ?? []) {
    const half = String(section.layout).includes('-')
    for (const column of section.columns ?? []) {
      for (const f of column.fields ?? []) {
        const opts = f.options && !Array.isArray(f.options) ? f.options : {}
        let type = f.type
        if (f.type === 'select' && opts.source === 'dataset') type = DATASET_TYPES[opts.dataset] ?? 'select'
        if (f.type === 'select' && opts.source === 'context' && opts.context === 'positions') type = 'position'
        const condition = f.visibility?.conditions?.[0]
        const consent = f.settings?.consent
        out.push({
          key: f.key,
          type,
          width: half ? 'half' : 'full',
          required: Boolean(f.required),
          label: f.label?.[locale] ?? null,
          placeholder: f.placeholder?.[locale] ?? null,
          help: f.help?.[locale] ?? null,
          multiple: Boolean(f.multiple),
          options: opts.source === 'manual' ? (opts.items ?? []).map((o: any) => ({ value: o.value, label: o.label?.[locale] ?? o.value })) : [],
          consent: consent ? { linkText: consent.link_text?.[locale] ?? null, content: await html(consent.content?.[locale]) } : {},
          showWhen: condition ? { field: condition.field, operator: condition.operator, value: String(condition.value) } : {},
        })
      }
    }
  }
  return out
}

async function importForms() {
  for (const f of t.form_builder_forms) {
    const schema = json(f.schema)
    const s = json(f.settings) ?? {}
    const pick = (loc: Locale) => ({
      submitLabel: s.submit_label?.[loc] ?? null,
      success: { title: s.success?.title?.[loc] ?? null, message: s.success?.message?.[loc] ?? null },
      notifySubject: s.notification?.subject?.[loc] ?? null,
      thankYou: { enabled: Boolean(s.thank_you?.enabled), subject: s.thank_you?.subject?.[loc] ?? null, message: s.thank_you?.message?.[loc] ?? null },
    })
    const doc = await createLocalized(
      'forms',
      { fields: await formFields(schema, 'tr'), ...pick('tr') },
      { fields: await formFields(schema, 'en'), ...pick('en') },
      { name: f.name, key: f.key, isActive: Boolean(f.is_active), notify: s.notification?.recipients ?? [] },
    )
    map.forms.set(Number(f.id), doc.id)
  }

  let files = 0
  for (const sub of [...t.form_builder_submissions].sort((a, b) => Number(a.id) - Number(b.id))) {
    const fileIds: Id[] = []
    for (const m of t.media.filter((x) => x.model_type === 'form_builder_submission' && Number(x.model_id) === Number(sub.id))) {
      const id = await upload(
        path.join(FILES, 'media/form_builder_submission', String(sub.id), String(m.id), String(m.file_name)),
        {},
        'private-files',
      )
      if (id != null) fileIds.push(id), files++
    }
    await payload.create({
      collection: 'form-submissions',
      data: {
        number: sub.number,
        form: sub.form_id ? map.forms.get(Number(sub.form_id)) : null,
        formName: sub.form_name,
        status: sub.status === 'new' ? 'new' : 'read',
        entries: json(sub.entries),
        files: fileIds,
        locale: sub.locale,
        url: sub.url,
        ip: sub.ip,
        userAgent: sub.user_agent,
        createdAt: date(sub.created_at),
      } as any,
    })
  }
  log('forms', map.forms.size, 'submissions', t.form_builder_submissions.length, 'files', files)
}

async function importPages() {
  // First pass: every page exists (menus and blocks may point at any of them).
  for (const p of [...t.pages].sort(byOrder)) {
    const title = translations(p.title), slug = translations(p.slug)
    const doc = await createLocalized('pages', { title: title.tr, slug: slug.tr }, { title: title.en, slug: slug.en }, {
      placeholder: p.placeholder,
      publishedAt: date(p.published_at ?? p.created_at),
      _status: 'published',
    })
    map.pages.set(Number(p.id), doc.id)
  }
  // Second pass: blocks and SEO per locale.
  for (const p of t.pages) {
    const blocks = translations(p.blocks)
    const seo = translations(p.seo)
    for (const locale of LOCALES) {
      const meta = seo[locale] ?? {}
      await payload.update({
        collection: 'pages',
        id: map.pages.get(Number(p.id))!,
        locale,
        data: {
          layout: await convertLayout(blocks[locale], locale === 'en' ? blocks.tr : undefined),
          meta: { title: meta.title ?? null, description: meta.description ?? null, image: mediaRef(meta.image ?? meta.og_image) },
          _status: 'published',
        } as any,
      })
    }
  }
  log('pages', map.pages.size)
}

async function importOrders() {
  for (const o of [...t.orders].sort((a, b) => Number(a.id) - Number(b.id))) {
    const items = t.order_items.filter((i) => Number(i.order_id) === Number(o.id))
    const activity = t.order_activities.filter((a) => Number(a.order_id) === Number(o.id))
    await payload.create({
      collection: 'orders',
      data: {
        number: o.number,
        status: o.status,
        name: o.name,
        email: o.email,
        phone: o.phone,
        address: o.address,
        province: o.province,
        district: o.district,
        message: o.message,
        consent: Boolean(o.consent),
        dealer: o.dealer_id ? map.dealers.get(Number(o.dealer_id)) : null,
        dealerName: o.dealer_name,
        items: items.map((i) => ({
          variant: i.product_variant_id ? map.variants.get(Number(i.product_variant_id)) : null,
          productName: i.product_name,
          variantLabel: i.variant_label,
          portion: i.portion,
          unitPrice: Number(i.unit_price),
          deposit: Number(i.deposit ?? 0),
          quantity: Number(i.quantity),
          total: Number(i.total),
        })),
        subtotal: Number(o.subtotal),
        depositTotal: Number(o.deposit_total ?? 0),
        total: Number(o.total),
        activity: activity.map((a) => ({
          fromStatus: a.from_status,
          toStatus: a.to_status,
          reason: a.reason,
          user: a.admin_id ? (map.users.get(Number(a.admin_id)) ?? null) : null,
          at: date(a.created_at),
        })),
        locale: o.locale,
        url: o.url,
        ip: o.ip,
        userAgent: o.user_agent,
        createdAt: date(o.created_at),
      } as any,
    })
  }

  for (const s of t.subscriptions) {
    await payload.create({
      collection: 'subscribers',
      data: {
        email: s.email,
        phone: s.phone,
        unsubscribeToken: s.unsubscribe_token,
        unsubscribedAt: date(s.unsubscribed_at) ?? null,
        fields: json(s.fields),
        locale: s.locale,
        url: s.url,
        ip: s.ip,
        createdAt: date(s.created_at),
      } as any,
    })
  }
  log('orders', t.orders.length, 'items', t.order_items.length, 'subscribers', t.subscriptions.length)
}

async function importRedirects() {
  for (const r of t.redirects) {
    if (!r.enabled) continue
    await payload.create({
      collection: 'redirects',
      data: { from: r.source, to: { type: 'custom', url: r.destination }, type: String(r.status_code) } as any,
    })
  }
  log('redirects', t.redirects.length)
}

async function importMenus() {
  const items = t.menus
  const toItem = (m: Row) => ({
    title: m.title,
    page: m.related_type === 'page' && m.related_id ? (map.pages.get(Number(m.related_id)) ?? null) : null,
    url: m.related_type === 'page' ? null : m.url === '#' ? null : m.url,
    newTab: m.target === '_blank',
  })
  const LOCATIONS: Record<string, string> = { header_left: 'headerLeft', header_right: 'headerRight', footer: 'footer', law: 'law' }
  for (const locale of LOCALES) {
    const data: Record<string, unknown> = {}
    for (const [loc, key] of Object.entries(LOCATIONS)) {
      const roots = items.filter((m) => m.location === loc && m.locale === locale && !m.parent_id).sort((a, b) => Number(a._lft) - Number(b._lft))
      data[key] = roots.map((root) => {
        const children = items.filter((c) => Number(c.parent_id) === Number(root.id)).sort((a, b) => Number(a._lft) - Number(b._lft))
        return key.startsWith('header') ? { ...toItem(root), children: children.map(toItem) } : toItem(root)
      })
    }
    await payload.updateGlobal({ slug: 'menus', locale, data: data as any })
  }
  log('menus', items.length)
}

async function importSettings() {
  const s = (group: string, name: string) => json(t.settings.find((x) => x.group === group && x.name === name)?.payload)
  const general = s('general', 'non_translated') ?? {}
  const translated = s('general', 'translated')?.entry ?? {}
  const seo = s('seo', 'payload')?.entry ?? {}
  const cookie = s('cookie', 'payload')?.entry ?? {}
  const delivery = s('email', 'delivery_address') ?? {}

  const defaultImage = general.default_image
    ? await upload(path.join(FILES, 'public', general.default_image), { alt: 'Bülent Börekçilik' })
    : null

  const button = (b: any) => (b ? { text: b.text, action: b.action, target: b.target ?? '_self', enabled: b.enabled !== false } : undefined)

  for (const locale of LOCALES) {
    const tr = translated[locale] ?? {}
    const seoL = seo[locale] ?? {}
    const cookieL = cookie[locale] ?? {}
    await payload.updateGlobal({
      slug: 'settings',
      locale,
      data: {
        general: {
          logo: mediaRef(general.logo),
          favicon: mediaRef(general.favicon),
          defaultImage,
          phone: general.phone,
          email: general.email,
          address: general.address,
          mapsUrl: general.maps_url,
          mapLatitude: general.map_location?.lat ?? null,
          mapLongitude: general.map_location?.lng ?? null,
          footer: {
            phoneLabel: tr.footer?.contact?.phone_label ?? null,
            emailLabel: tr.footer?.contact?.email_label ?? null,
            addressLabel: tr.footer?.contact?.address_label ?? null,
            contactEyebrow: tr.footer?.form?.eyebrow ?? null,
            contactTitle: tr.footer?.form?.title ?? null,
            contactHighlight: tr.footer?.form?.highlight ?? null,
          },
          campaign: {
            enabled: Boolean(general.campaign_enabled),
            endsAt: date(general.campaign_ends_at) ?? null,
            badge: tr.footer?.campaign?.badge ?? null,
            title: tr.footer?.campaign?.title ?? null,
            offer: tr.footer?.campaign?.offer ?? null,
            endText: tr.footer?.campaign?.end_text ?? null,
          },
          subscribeNotice: await html(tr.gdpr_texts?.subscribe),
        },
        seo: {
          titleBefore: Boolean(seoL.title_before),
          title: seoL.title ?? null,
          separator: seoL.separator ?? '-',
          description: seoL.description ?? null,
          keywords: seoL.keywords ?? [],
          ogImage: mediaRef(seoL.default_og_image),
          twitterCard: seoL.default_twitter_card ?? null,
          twitterSite: seoL.twitter_site && seoL.twitter_site !== '@username' ? seoL.twitter_site : null,
          schemaType: seoL.default_schema_type ?? null,
          robotsTxt: s('seo', 'robots'),
        },
        social: { accounts: s('social', 'accounts') ?? [] },
        cookie: {
          title: cookieL.title ?? null,
          description: cookieL.description ?? null,
          privacyPolicy: button(cookieL.privacy_policy),
          cookiePolicy: button(cookieL.cookie_policy),
        },
        scripts: { head: s('scripts', 'site_head'), body: s('scripts', 'site_body'), footer: s('scripts', 'site_footer') },
        email: {
          orders: delivery.orders ?? [],
          // The old default receiver was Penta's demo inbox; every form has its own recipients.
          forms: ['info@bulentborekcilik.com'],
        },
      } as any,
    })
  }
  log('settings')
}

// ---------------------------------------------------------------- client decisions
/**
 * Changes the client asked for on top of the old content, re-applied on every import:
 * - 20.10.2026: the home hero shows its image slides first and the video slide last, so the
 *   page opens on a light image instead of waiting on a video.
 */
async function applyClientDecisions() {
  const home = (await payload.find({ collection: 'pages', where: { placeholder: { equals: 'home' } }, limit: 1, depth: 1 })).docs[0] as any
  if (!home) return
  for (const locale of LOCALES) {
    const doc = (await payload.findByID({ collection: 'pages', id: home.id, locale, depth: 1 })) as any
    const layout = (doc.layout ?? []).map((block: any) => {
      if (block.blockType !== 'homeHeroSlider') return block
      const isVideoSlide = (s: any) => String(s.media?.mimeType ?? '').startsWith('video/')
      const slides = [...(block.slides ?? []).filter((s: any) => !isVideoSlide(s)), ...(block.slides ?? []).filter(isVideoSlide)]
      return { ...block, slides }
    })
    await payload.update({ collection: 'pages', id: home.id, locale, depth: 0, data: { layout, _status: 'published' } as any })
  }
  log('client decisions: home hero video slide moved last')
}

// ---------------------------------------------------------------- run
await importMedia()
await importUsers()
await importCatalog()
await importForms()
await importPages()
await importOrders()
await importRedirects()
await importMenus()
await importSettings()
await applyClientDecisions()

if (missing.length) {
  log(`MISSING (${missing.length}):`)
  for (const m of [...new Set(missing)]) console.log('  -', m)
}
log('done')
process.exit(0)
