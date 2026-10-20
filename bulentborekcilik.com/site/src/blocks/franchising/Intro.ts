import type { Block } from 'payload'

import { mediaField } from '../../fields/media'

/** franchising.intro — a sticky photo with a pinned polaroid, and the text. */
export const FranchisingIntro: Block = {
  slug: 'franchisingIntro',
  interfaceName: 'FranchisingIntroBlock',
  labels: { singular: 'Franchising - Tanıtım', plural: 'Franchising - Tanıtım' },
  fields: [
    {
      type: 'row',
      fields: [
        mediaField({ name: 'image', label: 'Görsel', accept: ['image'] }),
        mediaField({ name: 'pinned_image', label: 'Raptiyeli Fotoğraf', accept: ['image'] }),
      ],
    },
    {
      name: 'content',
      label: 'Metin',
      type: 'richText',
      admin: { description: 'Başlıktaki kalın kısım turuncu görünür.' },
    },
  ],
}
