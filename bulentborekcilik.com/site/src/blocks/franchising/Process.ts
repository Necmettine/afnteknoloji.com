import type { Block } from 'payload'

import { mediaField } from '../../fields/media'

/** franchising.process — "Süreçlerimiz": numbered steps on a line, each driving a slide. */
export const FranchisingProcess: Block = {
  slug: 'franchisingProcess',
  interfaceName: 'FranchisingProcessBlock',
  labels: { singular: 'Franchising - Süreçlerimiz', plural: 'Franchising - Süreçlerimiz' },
  fields: [
    { name: 'title', label: 'Başlık', type: 'text' },
    {
      name: 'steps',
      label: 'Adımlar',
      type: 'array',
      admin: { initCollapsed: true, description: 'Numaralar (01, 02, ...) sıraya göre otomatik verilir.' },
      fields: [
        { name: 'title', label: 'Başlık', type: 'text', required: true },
        { name: 'text', label: 'Metin', type: 'textarea' },
        mediaField({ name: 'image', label: 'Görsel', accept: ['image'] }),
      ],
    },
  ],
}
