import type { Block } from 'payload'

import { mediaField } from '../../fields/media'

/** franchising.concept-slider — full-height photo slider, each slide a photo with a title and text. */
export const FranchisingConceptSlider: Block = {
  slug: 'franchisingConceptSlider',
  interfaceName: 'FranchisingConceptSliderBlock',
  labels: { singular: 'Franchising - Görsel Slider', plural: 'Franchising - Görsel Slider' },
  fields: [
    {
      name: 'slides',
      label: 'Slaytlar',
      type: 'array',
      admin: { initCollapsed: true },
      fields: [
        mediaField({ name: 'image', label: 'Görsel', accept: ['image'], required: true }),
        {
          name: 'title',
          label: 'Başlık',
          type: 'text',
          admin: { description: 'Turuncu kısmı ** ile sarın: **Bülent Börekçilik** Konsepti' },
        },
        { name: 'text', label: 'Metin', type: 'textarea' },
      ],
    },
  ],
}
