import type { Block } from 'payload'

import { mediaField } from '../../fields/media'

/**
 * pastry-break.hero — the dark opening of the pastry break page, closing on the catalogues: one
 * button opens a picker and the chosen catalogue as a page-turning book, the other downloads it.
 */
export const PastryBreakHero: Block = {
  slug: 'pastryBreakHero',
  interfaceName: 'PastryBreakHeroBlock',
  labels: { singular: 'Bir Börek Molası - Giriş ve Kataloglar', plural: 'Bir Börek Molası - Giriş ve Kataloglar' },
  fields: [
    {
      name: 'title',
      label: 'Başlık',
      type: 'text',
      admin: { description: 'Boş bırakılırsa sayfanın kendi başlığı kullanılır.' },
    },
    mediaField({ name: 'image', label: 'Görsel', accept: ['image'] }),
    {
      name: 'heading',
      label: 'Katalog Başlığı',
      type: 'text',
      admin: { description: 'Soluk kısmı ** ile sarın: **2025** Ürün Kataloğu' },
    },
    { name: 'description', label: 'Katalog Açıklaması', type: 'textarea' },
    {
      name: 'catalogs',
      label: 'Kataloglar',
      type: 'array',
      admin: { initCollapsed: true },
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'title', label: 'Başlık', type: 'text', required: true },
            { name: 'meta', label: 'Alt Bilgi', type: 'text', admin: { placeholder: '2025 · Bülent Börekçilik' } },
          ],
        },
        {
          type: 'row',
          fields: [
            mediaField({
              name: 'cover',
              label: 'Kapak Görseli',
              accept: ['image'],
              description: 'Katalog seçme penceresinde görünen kapak.',
            }),
            mediaField({ name: 'file', label: 'PDF', accept: ['pdf'], required: true }),
          ],
        },
      ],
    },
  ],
}
