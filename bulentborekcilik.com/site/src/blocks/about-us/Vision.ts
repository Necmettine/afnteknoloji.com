import type { Block, GroupField } from 'payload'

import { mediaField } from '../../fields/media'

/** A Filament `Fieldset::make(...)->statePath($name)` holding a title and a text. */
const textCard = (name: string, label: string): GroupField => ({
  name,
  label,
  type: 'group',
  fields: [
    { name: 'title', label: 'Başlık', type: 'text' },
    { name: 'text', label: 'Metin', type: 'textarea' },
  ],
})

/**
 * about-us.vision — vision and mission cards around a small product slider (all orderable
 * products, computed at render time), a quote over a photo and a second photo.
 */
export const AboutUsVision: Block = {
  slug: 'aboutUsVision',
  interfaceName: 'AboutUsVisionBlock',
  labels: { singular: 'Hakkımızda - Vizyon & Misyon', plural: 'Hakkımızda - Vizyon & Misyon' },
  fields: [
    mediaField({ name: 'image', label: 'Alt Görsel', accept: ['image'] }),
    textCard('vision', 'Vizyon Kartı'),
    textCard('mission', 'Misyon Kartı'),
    {
      name: 'quote',
      label: 'Alıntılı Görsel',
      type: 'group',
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'highlight', label: 'Alıntı - Kalın Satır', type: 'text' },
            { name: 'text', label: 'Alıntı - Devamı', type: 'text' },
          ],
        },
        mediaField({ name: 'image', label: 'Görsel', accept: ['image'] }),
      ],
    },
  ],
}
