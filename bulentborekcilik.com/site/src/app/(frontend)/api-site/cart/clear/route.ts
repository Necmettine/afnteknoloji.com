import { cartRequest, cartResponse } from '@/lib/cart'

export const dynamic = 'force-dynamic'

/** Cart::clear() */
export async function POST(request: Request) {
  const { locale } = await cartRequest(request)
  return cartResponse(locale, [])
}
