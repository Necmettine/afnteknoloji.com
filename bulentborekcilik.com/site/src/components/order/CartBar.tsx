'use client'

import { useEffect, useState } from 'react'

import type { Locale } from '@/lib/i18n'

import { CART_EVENT, fetchCart, type CartUpdatedDetail } from './cartClient'

type Props = {
  locale: Locale
  /** cartUrl(locale) */
  cartUrl: string | null
  /** Hidden on the cart page itself. */
  onCheckout?: boolean
  /** "Adet Ürün Seçildi" / "SEPETE GİT" in the page's language (t() is server side). */
  labels: { selected: string; goToCart: string }
}

/**
 * Port of livewire/order/cart-bar.blade.php (App\Livewire\Order\CartBar): the fixed
 * "X Adet Ürün Seçildi / SEPETE GİT" bar. Like the deferred Livewire component it starts as a
 * hidden placeholder, reads the visitor's own cart once the page is up, and refreshes on
 * `cart-updated`. Hidden while the cart is empty and on the cart page.
 */
export function CartBar({ locale, cartUrl, onCheckout = false, labels }: Props) {
  const [count, setCount] = useState<number | null>(null)

  useEffect(() => {
    let alive = true
    fetchCart(locale)
      .then((state) => alive && setCount(state.count))
      .catch(() => alive && setCount(0))
    const onUpdate = (event: Event) => {
      const detail = (event as CustomEvent<CartUpdatedDetail>).detail
      if (detail && typeof detail.count === 'number') setCount(detail.count)
      else fetchCart(locale).then((state) => setCount(state.count)).catch(() => {})
    }
    window.addEventListener(CART_EVENT, onUpdate)
    return () => {
      alive = false
      window.removeEventListener(CART_EVENT, onUpdate)
    }
  }, [locale])

  // Livewire's placeholder(): hidden from the start, so an empty cart never fades a bar out.
  if (count === null) return <div className="opacity-0"></div>

  const active = count > 0 && !onCheckout && Boolean(cartUrl)

  return (
    <div
      className={[
        'cart-fixed group/search pointer-events-none opacity-0 translate-y-full [&.active]:opacity-100 [&.active]:translate-y-0 fixed z-200 flex h-full w-full items-end pb-30 justify-center duration-500 max-lg:px-30 max-sm:px-15 md:h-dvh max-md:pb-30 max-sm:pb-20',
        active ? 'active' : '',
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <div className="relative flex flex-col max-w-600 w-full group-[&.active]/search:pointer-events-auto">
        <div className="flex-between gap-from-15 gap-to-30 bg-white shadow-2xl border border-black/10 rounded-full w-full p-12 pl-from-12 pl-to-24 max-md:py-8">
          <div className="flex items-center gap-from-12 gap-to-24">
            <div className="image size-from-20 size-to-40">
              <img className="full-contain" width="40" height="40" src="/assets/image/pastry/icon-1.webp" alt="" aria-hidden="true" />
            </div>
            <h6 className="text-from-15 text-to-20 text-[#242424] [&_strong]:font-bold">
              <strong>{count}</strong> {labels.selected}
            </h6>
          </div>
          {cartUrl ? (
            <a
              href={cartUrl}
              className="pastry-tab text-[14px] flex-center w-full max-w-275 bg-primary text-white border border-primary md:hover:bg-white max-sm:w-auto max-sm:shrink-0 md:hover:text-primary rounded-full cursor-pointer h-52 max-md:h-46 px-30 max-lg:px-20 max-md:px-15 duration-500 font-bold tracking-[-0.12px] uppercase max-sm:h-40"
            >
              {labels.goToCart}
            </a>
          ) : null}
        </div>
      </div>
    </div>
  )
}
