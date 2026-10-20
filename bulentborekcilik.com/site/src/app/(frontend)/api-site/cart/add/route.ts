import { activeVariants, addItem, cartRequest, cartResponse, MAX_QUANTITY, readCart } from '@/lib/cart'

export const dynamic = 'force-dynamic'

/** ProductCard::add(): only an active variant of an active product goes in, at most 99. */
export async function POST(request: Request) {
  const { variantId, quantity, locale } = await cartRequest(request)
  const items = await readCart()
  if (variantId < 1 || quantity < 1 || (await activeVariants(locale, [variantId])).length === 0) {
    return cartResponse(locale, items)
  }
  return cartResponse(locale, addItem(items, variantId, Math.min(quantity, MAX_QUANTITY)))
}
