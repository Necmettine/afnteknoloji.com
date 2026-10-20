import { cartRequest, cartResponse, MAX_QUANTITY, readCart, setItem } from '@/lib/cart'

export const dynamic = 'force-dynamic'

/** Checkout::updateQuantity(): only a line already in the cart; 0 takes it out. */
export async function POST(request: Request) {
  const { variantId, quantity, locale } = await cartRequest(request)
  const items = await readCart()
  if (!items.some(([id]) => id === variantId)) return cartResponse(locale, items)
  return cartResponse(locale, setItem(items, variantId, Math.min(Math.max(quantity, 0), MAX_QUANTITY)))
}
