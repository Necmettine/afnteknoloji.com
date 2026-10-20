import type { Block } from 'payload'

import { mediaField } from '../../fields/media'

/** about-us.history — a strip of years driving a slider of milestones. */
export const AboutUsHistory: Block = {
  slug: 'aboutUsHistory',
  interfaceName: 'AboutUsHistoryBlock',
  labels: { singular: 'Hakkımızda - Tarihçe', plural: 'Hakkımızda - Tarihçe' },
  fields: [
    { name: 'title', label: 'Başlık', type: 'text' },
    {
      name: 'items',
      label: 'Yıllar',
      type: 'array',
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'year', label: 'Yıl', type: 'text', required: true },
            { name: 'label', label: 'Etiket', type: 'text' },
          ],
        },
        { name: 'title', label: 'Başlık', type: 'text' },
        { name: 'description', label: 'Açıklama', type: 'textarea' },
        {
          type: 'row',
          fields: [
            mediaField({ name: 'image', label: 'Görsel', accept: ['image'] }),
            mediaField({
              name: 'video',
              label: 'Video',
              accept: ['video'],
              description: 'Görselin üzerindeki oynat butonu bu videoyu açar.',
            }),
          ],
        },
      ],
    },
  ],
}
