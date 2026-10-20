import type { Block } from 'payload'

import { buttonField } from '../../fields/button'
import { PRODUCTS } from '../../fields/relations'

/** home.best-sellers — the best-selling products slider (products resolved at render time). */
export const HomeBestSellers: Block = {
  slug: 'homeBestSellers',
  interfaceName: 'HomeBestSellersBlock',
  labels: { singular: 'Anasayfa - En Çok Satanlar', plural: 'Anasayfa - En Çok Satanlar' },
  fields: [
    { name: 'title', label: 'Başlık', type: 'text' },
    {
      name: 'product_ids',
      label: 'Ürünler',
      type: 'relationship',
      relationTo: PRODUCTS,
      hasMany: true,
      admin: {
        description:
          'Boş bırakılırsa "En Çok Satanlarda Göster" işaretli ürünler listelenir. Sıralama, Ürünler sayfasındaki sıradır.',
      },
    },
    buttonField(),
  ],
}
