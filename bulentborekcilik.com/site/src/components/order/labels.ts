import type { T } from '@/lib/i18n'

import type { ProductCardLabels } from './ProductCard'

/** The product card's strings in the page's language (the client component gets them ready-made). */
export const productCardLabels = (t: T): ProductCardLabels => ({
  add: t('SEPETE EKLE'),
  adding: t('EKLENİYOR...'),
  added: t('SEPETE EKLENDİ'),
  deposit: t('DEPOZİTO'),
  weight: t('Ağırlık'),
  decrease: t('Azalt'),
  increase: t('Artır'),
  quantity: t('Adet'),
})
