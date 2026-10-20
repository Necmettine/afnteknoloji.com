import type { Locale } from '@/lib/i18n'
import type { CartState } from '@/lib/cart'

/** Livewire's `cart-updated` event, as a window event carrying the fresh cart. */
export const CART_EVENT = 'cart-updated'

export type CartUpdatedDetail = CartState

async function call(path: string, locale: Locale, body?: Record<string, unknown>): Promise<CartState> {
  const res = await fetch(`/api-site/cart${path}${body ? '' : `?locale=${locale}`}`, {
    method: body ? 'POST' : 'GET',
    headers: body ? { 'Content-Type': 'application/json' } : undefined,
    body: body ? JSON.stringify({ ...body, locale }) : undefined,
    credentials: 'same-origin',
    cache: 'no-store',
  })
  if (!res.ok) throw new Error(`cart ${res.status}`)
  return (await res.json()) as CartState
}

/** Tells the cart bar and the checkout (and anything else listening) that the cart changed. */
export function announce(state: CartState) {
  window.dispatchEvent(new CustomEvent<CartUpdatedDetail>(CART_EVENT, { detail: state }))
}

export const fetchCart = (locale: Locale) => call('', locale)

export async function addToCart(locale: Locale, variantId: number, quantity: number) {
  const state = await call('/add', locale, { variantId, quantity })
  announce(state)
  return state
}

export async function setCartQuantity(locale: Locale, variantId: number, quantity: number) {
  const state = await call('/set', locale, { variantId, quantity })
  announce(state)
  return state
}
