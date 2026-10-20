import type { CollectionConfig } from 'payload'

import { publicContent } from '../access'

export const Media: CollectionConfig = {
  slug: 'media',
  labels: { singular: 'Medya', plural: 'Medya Kütüphanesi' },
  admin: { group: 'İçerik' },
  access: publicContent,
  folders: true,
  fields: [
    { name: 'alt', label: 'Alternatif Metin', type: 'text', localized: true },
    {
      name: 'poster',
      label: 'Kapak Görseli',
      type: 'upload',
      relationTo: 'media',
      filterOptions: { mimeType: { contains: 'image' } },
      admin: {
        condition: (data) => Boolean(data?.mimeType?.startsWith('video/')),
        description: 'Video yüklenene kadar gösterilir; sayfa beklemeden açılır. Genelde videonun ilk karesi.',
      },
    },
  ],
  upload: {
    mimeTypes: ['image/*', 'video/*', 'application/pdf'],
    imageSizes: [
      { name: 'thumb', width: 400 },
      { name: 'card', width: 800 },
      { name: 'wide', width: 1920 },
    ],
    focalPoint: true,
  },
}
