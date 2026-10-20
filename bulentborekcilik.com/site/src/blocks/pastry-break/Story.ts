import type { Block } from 'payload'

import { mediaField } from '../../fields/media'

/** pastry-break.story — a pinned photo, a small eyebrow and a large centred paragraph. */
export const PastryBreakStory: Block = {
  slug: 'pastryBreakStory',
  interfaceName: 'PastryBreakStoryBlock',
  labels: { singular: 'Bir Börek Molası - Hikaye', plural: 'Bir Börek Molası - Hikaye' },
  fields: [
    mediaField({ name: 'image', label: 'Raptiyeli Fotoğraf', accept: ['image'] }),
    {
      name: 'eyebrow',
      label: 'Üst Yazı',
      type: 'text',
      admin: { description: 'Kalın kısmı ** ile sarın: **Bülent Börekçiliğin** Hikayesini Keşfedin' },
    },
    {
      // A plain Textarea in Filament (not rich text): highlights are **marked** in the string.
      name: 'content',
      label: 'Metin',
      type: 'textarea',
      admin: { description: 'Vurgulu (turuncu, el yazısı) kısımları ** ile sarın.' },
    },
  ],
}
