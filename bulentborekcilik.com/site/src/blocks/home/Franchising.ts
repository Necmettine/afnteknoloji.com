import type { Block } from 'payload'

import { buttonField } from '../../fields/button'
import { mediaField } from '../../fields/media'

/** home.franchising — franchising teaser: copy on the left, three scrolling photo columns. */
export const HomeFranchising: Block = {
  slug: 'homeFranchising',
  interfaceName: 'HomeFranchisingBlock',
  labels: { singular: 'Anasayfa - Franchising', plural: 'Anasayfa - Franchising' },
  fields: [
    { name: 'eyebrow', label: 'Üst Başlık', type: 'text' },
    {
      type: 'row',
      fields: [
        { name: 'title_highlight', label: 'Başlık - Turuncu Kısım', type: 'text' },
        { name: 'title', label: 'Başlık - Devamı', type: 'text' },
        { name: 'title_underline', label: 'Başlık - Altı Çizili Son Kısım', type: 'text' },
      ],
    },
    { name: 'description', label: 'Açıklama', type: 'textarea' },
    buttonField({ description: 'Boş bırakılırsa Franchising sayfasına gider.' }),
    mediaField({ name: 'column_1', label: '1. Kolon Görselleri', accept: ['image'], hasMany: true }),
    mediaField({ name: 'column_2', label: '2. Kolon Görselleri', accept: ['image'], hasMany: true }),
    mediaField({ name: 'column_3', label: '3. Kolon Görselleri', accept: ['image'], hasMany: true }),
  ],
}
