import { cartResponse, localeOf } from '@/lib/cart'

export const dynamic = 'force-dynamic'

/** The cart's lines and totals (CartBar's count, the checkout's list). */
export async function GET(request: Request) {
  return cartResponse(localeOf(new URL(request.url).searchParams.get('locale')))
}
