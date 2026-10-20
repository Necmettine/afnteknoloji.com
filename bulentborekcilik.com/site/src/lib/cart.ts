import { cookies } from 'next/headers'

import { formatWeight } from './format'
import type { Locale } from './i18n'
import { translate } from './i18n'
import { payload } from './payload'
import type { Media, Product, ProductVariant } from '@/payload-types'

/**
 * Port of app/Services/Cart.php: the visitor's cart is variant id => quantity and nothing else,
 * kept in an httpOnly cookie (the old site kept it in the session).
 *
 * Names, prices and deposits are read from the database every time, so what the cart shows and
 * what an order stores are always the current figures, and nothing sent from the browser can
 * change a price. A variant that was switched off or deleted -- or whose product was -- drops
 * out of the cart the next time it is read.
 */

export const CART_COOKIE = 'cart'
export const MAX_QUANTITY = 99
/** The old session lifetime (SESSION_LIFETIME=120 minutes); every cart request renews it. */
export const CART_MAX_AGE = 60 * 120

export type VariantType = ProductVariant['type']
/** The order page's tabs, in the enum's order (App\Enums\Order\VariantType). */
export const VARIANT_TYPES: VariantType[] = ['tray', 'kilogram', 'piece']
export const TAB_LABELS: Record<VariantType, string> = {
  tray: 'TEPSİ SİPARİŞİ',
  kilogram: 'KG OLARAK SİPARİŞ',
  piece: 'ADET OLARAK SİPARİŞ',
}

/** [variantId, quantity] in the order they were added. */
export type CartItems = [number, number][]

/**
 * The cookie holds `{"12":1,"3":2}`. JSON.parse would reorder integer keys, so the pairs are read
 * in the order they were written: the cart lists its lines in the order they were added.
 */
export function parseCart(raw: string | null | undefined): CartItems {
  if (!raw) return []
  let text = raw
  try {
    text = decodeURIComponent(raw)
  } catch {
    // already plain
  }
  const out: CartItems = []
  for (const m of text.matchAll(/"(\d+)"\s*:\s*(\d+)/g)) {
    const id = Number(m[1])
    const qty = Math.min(Number(m[2]), MAX_QUANTITY)
    if (id > 0 && qty > 0 && !out.some(([v]) => v === id)) out.push([id, qty])
  }
  return out
}

export const serializeCart = (items: CartItems) => '{' + items.map(([id, qty]) => `"${id}":${qty}`).join(',') + '}'

export async function readCart(): Promise<CartItems> {
  return parseCart((await cookies()).get(CART_COOKIE)?.value)
}

/** Only from a route handler or server action (cookies are read-only while rendering). */
export async function writeCart(items: CartItems): Promise<void> {
  const jar = await cookies()
  if (items.length === 0) {
    jar.delete(CART_COOKIE)
    return
  }
  jar.set(CART_COOKIE, serializeCart(items), {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: CART_MAX_AGE,
  })
}

/** Cart::add */
export function addItem(items: CartItems, variantId: number, quantity = 1): CartItems {
  const current = items.find(([id]) => id === variantId)?.[1] ?? 0
  return setItem(items, variantId, current + quantity)
}

/** Cart::set: a quantity of zero or less takes the line out. */
export function setItem(items: CartItems, variantId: number, quantity: number): CartItems {
  if (quantity <= 0) return items.filter(([id]) => id !== variantId)
  const qty = Math.min(Math.floor(quantity), MAX_QUANTITY)
  return items.some(([id]) => id === variantId)
    ? items.map(([id, q]) => [id, id === variantId ? qty : q] as [number, number])
    : [...items, [variantId, qty]]
}

// --- labels (ProductVariant::label() / portion()) ---------------------------------------------

/** Laravel's trans_choice for the two shapes the dictionaries use: `a|b` and `{1} a|[2,*] b`. */
export function transChoice(locale: Locale, key: string, count: number, replace: Record<string, string | number> = {}) {
  const line = translate(locale, key, { count, ...replace })
  const parts = line.split('|')
  if (parts.length === 1) return line
  for (const part of parts) {
    const m = /^\s*(\{(\d+)\}|\[(\d+|\*),\s*(\d+|\*)\])\s*(.*)$/s.exec(part)
    if (!m) continue
    if (m[2] !== undefined && Number(m[2]) === count) return m[5]
    if (m[3] !== undefined) {
      const lo = m[3] === '*' ? -Infinity : Number(m[3])
      const hi = m[4] === '*' ? Infinity : Number(m[4])
      if (count >= lo && count <= hi) return m[5]
    }
  }
  return (count === 1 ? parts[0] : parts[1]).replace(/^\s*(\{\d+\}|\[[^\]]+\])\s*/, '')
}

export function variantLabel(v: Pick<ProductVariant, 'type' | 'pieces' | 'weight' | 'trays'>, locale: Locale): string {
  if (v.type === 'piece') return transChoice(locale, ':count Adet', Number(v.pieces ?? 0))
  const label = translate(locale, ':weight KG', { weight: formatWeight(v.weight) })
  return v.trays ? `${label} · ${transChoice(locale, ':count Tepsi', Number(v.trays))}` : label
}

export function variantPortion(v: Pick<ProductVariant, 'slices' | 'people'>, locale: Locale): string | null {
  return (
    [
      v.slices ? translate(locale, ':count Dilim', { count: v.slices }) : null,
      v.people ? translate(locale, ':count Kişilik', { count: v.people }) : null,
    ]
      .filter(Boolean)
      .join(' / ') || null
  )
}

const asMedia = (m: unknown): Media | null => (m && typeof m === 'object' && 'url' in m ? (m as Media) : null)
const productOf = (v: ProductVariant): Product | null => (v.product && typeof v.product === 'object' ? v.product : null)

/** The variant's own picture (each weight is photographed apart), else the product's. */
export const variantImage = (v: ProductVariant): Media | null => asMedia(v.image) ?? asMedia(productOf(v)?.image)

// --- variants and products ----------------------------------------------------------------------

/** Fractional `_order` keys sort as plain strings (the panel's drag order). */
const byOrder = (a?: string | null, b?: string | null) => ((a ?? '') < (b ?? '') ? -1 : (a ?? '') > (b ?? '') ? 1 : 0)

/** Every active variant of an active product, with product and pictures populated, in panel order. */
export async function activeVariants(locale: Locale, ids?: number[]): Promise<ProductVariant[]> {
  if (ids && ids.length === 0) return []
  const res = await (await payload()).find({
    collection: 'product-variants',
    locale,
    depth: 2,
    limit: 500,
    pagination: false,
    sort: '_order',
    where: {
      and: [{ isActive: { equals: true } }, ...(ids ? [{ id: { in: ids } }] : [])],
    },
  })
  return (res.docs as ProductVariant[]).filter((v) => productOf(v)?.isActive !== false && productOf(v))
}

/** One product card's data (the old ProductCard component's product + its active variants). */
export type CardVariant = {
  id: number
  label: string
  portion: string | null
  price: number
  deposit: number
  image: Media | null
}
export type CardProduct = {
  id: number
  name: string
  badge: string | null
  description: string | null
  variants: CardVariant[]
}

export function cardVariant(v: ProductVariant, locale: Locale): CardVariant {
  return {
    id: v.id,
    label: variantLabel(v, locale),
    portion: variantPortion(v, locale),
    price: Number(v.price ?? 0),
    deposit: Number(v.deposit ?? 0),
    image: variantImage(v),
  }
}

/**
 * Product::orderable($type)->ordered(): active products with at least one active variant (of the
 * given kind), each with those variants, in panel order.
 */
export async function orderableProducts(locale: Locale, type?: VariantType, variants?: ProductVariant[]): Promise<CardProduct[]> {
  const all = variants ?? (await activeVariants(locale))
  const products = new Map<number, { product: Product; variants: ProductVariant[] }>()
  for (const v of all) {
    if (type && v.type !== type) continue
    const product = productOf(v)
    if (!product) continue
    const entry = products.get(product.id) ?? { product, variants: [] }
    entry.variants.push(v)
    products.set(product.id, entry)
  }
  return [...products.values()]
    .sort((a, b) => byOrder(a.product._order, b.product._order))
    .map(({ product, variants: vs }) => ({
      id: product.id,
      name: product.name,
      badge: product.badge ?? null,
      description: product.description ?? null,
      variants: vs.sort((a, b) => byOrder(a._order, b._order)).map((v) => cardVariant(v, locale)),
    }))
}

// --- lines ---------------------------------------------------------------------------------------

export type CartLine = {
  variantId: number
  productId: number
  productName: string
  label: string
  portion: string | null
  image: Media | null
  quantity: number
  unitPrice: number
  deposit: number
  total: number
  depositTotal: number
}

export type CartState = {
  lines: CartLine[]
  count: number
  subtotal: number
  depositTotal: number
  total: number
}

/**
 * Cart::lines(): the cart's lines with their current figures, in the order they were added.
 * `available` is what can still be ordered; a caller that may write cookies stores it back, so
 * the count stays honest.
 */
export async function cartLines(locale: Locale, items: CartItems): Promise<{ state: CartState; available: CartItems }> {
  const variants = await activeVariants(
    locale,
    items.map(([id]) => id),
  )
  const byId = new Map(variants.map((v) => [v.id, v]))
  const available = items.filter(([id]) => byId.has(id))
  const lines = available.map(([id, quantity]): CartLine => {
    const v = byId.get(id)!
    const price = Number(v.price ?? 0)
    const deposit = Number(v.deposit ?? 0)
    return {
      variantId: v.id,
      productId: productOf(v)!.id,
      productName: productOf(v)!.name,
      label: variantLabel(v, locale),
      portion: variantPortion(v, locale),
      image: variantImage(v),
      quantity,
      unitPrice: price,
      deposit,
      total: price * quantity,
      depositTotal: deposit * quantity,
    }
  })
  const subtotal = lines.reduce((sum, l) => sum + l.total, 0)
  const depositTotal = lines.reduce((sum, l) => sum + l.depositTotal, 0)
  return {
    state: {
      lines,
      count: lines.reduce((sum, l) => sum + l.quantity, 0),
      subtotal,
      depositTotal,
      total: subtotal + depositTotal,
    },
    available,
  }
}

// --- route handlers ------------------------------------------------------------------------------

export const localeOf = (value: unknown): Locale => (value === 'en' ? 'en' : 'tr')

/** Reads the cart, drops what can no longer be ordered, renews the cookie and returns the figures. */
export async function cartResponse(locale: Locale, items?: CartItems): Promise<Response> {
  const { state, available } = await cartLines(locale, items ?? (await readCart()))
  await writeCart(available)
  return Response.json(state, { headers: { 'Cache-Control': 'no-store' } })
}

/** The JSON body of a cart request: `{ variantId, quantity, locale }`. */
export async function cartRequest(request: Request): Promise<{ variantId: number; quantity: number; locale: Locale }> {
  const body = (await request.json().catch(() => ({}))) as Record<string, unknown>
  return {
    variantId: Math.floor(Number(body.variantId) || 0),
    quantity: Math.floor(Number(body.quantity) || 0),
    locale: localeOf(body.locale),
  }
}
