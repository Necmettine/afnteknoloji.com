import type { Block } from 'payload'

import { mediaField } from '../../fields/media'

/** pastry-order.steps — ordering steps (photo, icon, title, text) along a self-drawing line. */
export const PastryOrderSteps: Block = {
  slug: 'pastryOrderSteps',
  interfaceName: 'PastryOrderStepsBlock',
  labels: { singular: 'Börek Siparişi - Sipariş Adımları', plural: 'Börek Siparişi - Sipariş Adımları' },
  fields: [
    {
      name: 'steps',
      label: 'Adımlar',
      type: 'array',
      admin: { initCollapsed: true },
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'title', label: 'Başlık', type: 'text', required: true },
            { name: 'text', label: 'Açıklama', type: 'text' },
          ],
        },
        {
          type: 'row',
          fields: [
            mediaField({ name: 'image', label: 'Görsel', accept: ['image'] }),
            mediaField({ name: 'icon', label: 'İkon', accept: ['image'] }),
          ],
        },
      ],
    },
  ],
}
