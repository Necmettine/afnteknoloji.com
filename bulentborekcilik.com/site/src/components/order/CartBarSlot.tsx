import type { Locale } from '@/lib/i18n'
import { translator } from '@/lib/i18n'
import { cartUrl } from '@/lib/payload'

import { CartBar } from './CartBar'

/** `<livewire:order.cart-bar lazy :on-checkout />` as layouts/app.blade.php mounted it: drop this in the shell. */
export function CartBarSlot({ locale, onCheckout = false }: { locale: Locale; onCheckout?: boolean }) {
  const t = translator(locale)
  return (
    <CartBar
      locale={locale}
      cartUrl={cartUrl(locale)}
      onCheckout={onCheckout}
      labels={{ selected: t('Adet Ürün Seçildi'), goToCart: t('SEPETE GİT') }}
    />
  )
}
