import type { Block } from 'payload'

import { mediaField } from '../../fields/media'

/** about-us.features — three tilted feature cards; each card's style also sets its tilt. */
export const AboutUsFeatures: Block = {
  slug: 'aboutUsFeatures',
  interfaceName: 'AboutUsFeaturesBlock',
  labels: { singular: 'Hakkımızda - Özellik Kartları', plural: 'Hakkımızda - Özellik Kartları' },
  fields: [
    {
      name: 'cards',
      label: 'Kartlar',
      type: 'array',
      maxRows: 3,
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'title', label: 'Başlık', type: 'text' },
            {
              name: 'style',
              label: 'Görünüm',
              type: 'select',
              required: true,
              defaultValue: 'primary',
              options: [
                { label: 'Turuncu', value: 'primary' },
                { label: 'Koyu', value: 'dark' },
                { label: 'Açık', value: 'light' },
              ],
            },
          ],
        },
        { name: 'text', label: 'Metin', type: 'textarea' },
        mediaField({ name: 'icon', label: 'İkon', accept: ['image'] }),
      ],
    },
  ],
}
