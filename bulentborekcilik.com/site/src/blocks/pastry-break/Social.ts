import type { Block } from 'payload'

import { mediaField } from '../../fields/media'

/**
 * pastry-break.social — "Bizi Takip Edin": the social accounts (from the social media settings),
 * an Instagram post card and drifting photo columns behind it.
 */
export const PastryBreakSocial: Block = {
  slug: 'pastryBreakSocial',
  interfaceName: 'PastryBreakSocialBlock',
  labels: { singular: 'Bir Börek Molası - Sosyal Medya', plural: 'Bir Börek Molası - Sosyal Medya' },
  fields: [
    { name: 'eyebrow', label: 'El Yazısı Başlık', type: 'text' },
    { name: 'title', label: 'Başlık', type: 'text' },
    {
      name: 'text',
      label: 'Metin',
      type: 'textarea',
      admin: { description: 'Butonlar Ayarlar > Sosyal Medya hesaplarından (YouTube, Instagram, X) gelir.' },
    },
    {
      name: 'post',
      label: 'Instagram Gönderisi',
      type: 'group',
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'handle', label: 'Hesap Adı', type: 'text', admin: { placeholder: 'bulentborekcilik' } },
            { name: 'likes', label: 'Beğeni Metni', type: 'text' },
          ],
        },
        { name: 'caption', label: 'Açıklama', type: 'text' },
        { name: 'time', label: 'Zaman Metni', type: 'text' },
        mediaField({ name: 'media', label: 'Görsel / Videolar', accept: ['image', 'video'], hasMany: true }),
      ],
    },
    mediaField({
      name: 'background_images',
      label: 'Arka Plan Görselleri',
      accept: ['image'],
      hasMany: true,
      description: 'Kartın arkasında kayan dört sütun bu görsellerden oluşur.',
    }),
  ],
}
