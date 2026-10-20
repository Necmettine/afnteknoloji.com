import type { Block } from 'payload'

import { mediaField } from '../../fields/media'

/** general.image — a single image with an alternate text. */
export const GeneralImage: Block = {
  slug: 'generalImage',
  interfaceName: 'GeneralImageBlock',
  labels: { singular: 'Genel - Görsel', plural: 'Genel - Görsel' },
  fields: [
    // Filament's MediaPicker here sets no acceptedFileTypes.
    mediaField({ name: 'image', label: 'Görsel' }),
    { name: 'alt', label: 'Alt metni', type: 'text' },
  ],
}
