import type { CollectionConfig } from 'payload'

import { publicContent } from '../access'

export const Media: CollectionConfig = {
  slug: 'media',
  labels: { singular: 'Medya', plural: 'Medya Kütüphanesi' },
  admin: { group: 'İçerik' },
  access: publicContent,
  folders: true,
  fields: [{ name: 'alt', label: 'Alternatif Metin', type: 'text', localized: true }],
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
