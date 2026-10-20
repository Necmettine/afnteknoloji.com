import type { Block } from 'payload'

import { mediaField } from '../../fields/media'

/**
 * production-facilities.facilities — full-height photo slider with each facility's name, address
 * and directions, a thumbnail slider, tabs, and an info popup per facility.
 */
export const ProductionFacilitiesFacilities: Block = {
  slug: 'productionFacilitiesFacilities',
  dbName: 'facilities',
  interfaceName: 'ProductionFacilitiesFacilitiesBlock',
  labels: { singular: 'Üretim Tesisleri - Tesisler', plural: 'Üretim Tesisleri - Tesisler' },
  fields: [
    {
      name: 'items',
      label: 'Tesisler',
      type: 'array',
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'title', label: 'Tesis Adı', type: 'text', required: true },
            {
              name: 'soon',
              label: 'Yakında',
              type: 'checkbox',
              defaultValue: false,
              admin: { description: 'Sekmede "Yakında" rozeti gösterilir.' },
            },
          ],
        },
        { name: 'address', label: 'Adres', type: 'text' },
        {
          name: 'directions_url',
          label: 'Yol Tarifi Linki',
          type: 'text',
          // Filament: ->url()
          validate: (value: unknown) => {
            if (value === null || value === undefined || value === '') return true
            try {
              const url = new URL(String(value))
              return url.protocol === 'http:' || url.protocol === 'https:' ? true : 'Geçerli bir URL girin.'
            } catch {
              return 'Geçerli bir URL girin.'
            }
          },
        },
        {
          type: 'row',
          fields: [
            mediaField({ name: 'image', label: 'Arka Plan Görseli', accept: ['image'] }),
            mediaField({ name: 'thumbnail', label: 'Küçük Görsel', accept: ['image'] }),
          ],
        },
        { name: 'popup_title', label: 'Bilgi Penceresi - Başlık', type: 'text' },
        { name: 'popup_text', label: 'Bilgi Penceresi - Metin', type: 'textarea' },
        mediaField({ name: 'popup_image', label: 'Bilgi Penceresi - Görsel', accept: ['image'] }),
      ],
    },
  ],
}
