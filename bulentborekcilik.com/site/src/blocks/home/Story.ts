import type { Block } from 'payload'

import { buttonField } from '../../fields/button'
import { mediaField } from '../../fields/media'

/** home.story — a drawn line behind the title and a slider of short story cards with photos. */
export const HomeStory: Block = {
  slug: 'homeStory',
  interfaceName: 'HomeStoryBlock',
  labels: { singular: 'Anasayfa - Hikayemiz', plural: 'Anasayfa - Hikayemiz' },
  fields: [
    { name: 'title', label: 'Başlık', type: 'text' },
    buttonField(),
    {
      name: 'slides',
      label: 'Slaytlar',
      type: 'array',
      fields: [
        { name: 'title', label: 'Başlık', type: 'text' },
        { name: 'text', label: 'Metin', type: 'textarea' },
        mediaField({ name: 'image', label: 'Görsel', accept: ['image'] }),
      ],
    },
  ],
}
