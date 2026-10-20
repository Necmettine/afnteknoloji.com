import type { Block } from 'payload'

import { buttonField } from '../../fields/button'
import { mediaField } from '../../fields/media'

/** home.visit — the "İade-i Ziyaret" video band. */
export const HomeVisit: Block = {
  slug: 'homeVisit',
  interfaceName: 'HomeVisitBlock',
  labels: { singular: 'Anasayfa - Video Alanı', plural: 'Anasayfa - Video Alanı' },
  fields: [
    mediaField({ name: 'video', label: 'Arka Plan Videosu', accept: ['video', 'image'] }),
    {
      type: 'row',
      fields: [
        { name: 'title', label: 'Başlık', type: 'text' },
        { name: 'subtitle', label: 'Alt Başlık', type: 'text' },
      ],
    },
    { name: 'content', label: 'Metin', type: 'richText' },
    buttonField(),
  ],
}
