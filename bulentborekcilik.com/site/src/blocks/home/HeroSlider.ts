import type { Block } from 'payload'

import { mediaField } from '../../fields/media'

/** home.hero-slider — the home page opening: footage or photos behind a slide of copy. */
export const HomeHeroSlider: Block = {
  slug: 'homeHeroSlider',
  interfaceName: 'HomeHeroSliderBlock',
  labels: { singular: 'Anasayfa - Hero Slider', plural: 'Anasayfa - Hero Slider' },
  fields: [
    {
      name: 'heading',
      label: 'Sayfa Başlığı (H1)',
      type: 'text',
      admin: {
        description:
          'Slaytlarda başlık yoksa sayfanın görünmez H1 başlığı olarak kullanılır. Boş bırakılırsa sayfa adı kullanılır.',
      },
    },
    {
      type: 'row',
      fields: [
        { name: 'eyebrow', label: 'Üst Metin', type: 'text' },
        {
          name: 'eyebrow_highlight',
          label: 'Üst Metin - Vurgu',
          type: 'text',
          admin: { description: 'Alt satırda kalın gösterilir.' },
        },
      ],
    },
    {
      name: 'slides',
      label: 'Slaytlar',
      type: 'array',
      minRows: 1,
      fields: [
        {
          type: 'row',
          fields: [
            mediaField({ name: 'media', label: 'Görsel / Video', accept: ['image', 'video'], required: true }),
            mediaField({
              name: 'mobile_media',
              label: 'Mobil Görsel / Video',
              accept: ['image', 'video'],
              description:
                'Telefonda (768px altı) bu gösterilir; dikey 9:16 oranında hazırlayın (örn. 1080×1920). Boş bırakılırsa üstteki kullanılır.',
            }),
          ],
        },
        {
          type: 'row',
          fields: [
            { name: 'title', label: 'Başlık - 1. Satır', type: 'text' },
            { name: 'subtitle', label: 'Başlık - 2. Satır', type: 'text' },
          ],
        },
        { name: 'description', label: 'Açıklama', type: 'textarea' },
      ],
    },
  ],
}
