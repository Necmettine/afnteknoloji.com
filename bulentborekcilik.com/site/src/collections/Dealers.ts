import type { CollectionConfig } from 'payload'

import { publicContent } from '../access'

export const Dealers: CollectionConfig = {
  slug: 'dealers',
  labels: { singular: 'Bayi', plural: 'Bayiler' },
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'province', 'district', 'phone', 'isActive'],
    listSearchableFields: ['name', 'province', 'district', 'address'],
    group: 'Kurumsal',
  },
  access: publicContent,
  orderable: true,
  defaultSort: '_order',
  fields: [
    { name: 'name', label: 'Bayi Adı', type: 'text', required: true },
    {
      type: 'row',
      fields: [
        { name: 'phone', label: 'Telefon', type: 'text' },
        { name: 'email', label: 'E-posta', type: 'email' },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'province', label: 'İl', type: 'text', required: true, index: true },
        { name: 'district', label: 'İlçe', type: 'text', index: true },
      ],
    },
    { name: 'address', label: 'Adres', type: 'textarea' },
    {
      type: 'row',
      fields: [
        { name: 'latitude', label: 'Enlem', type: 'number', required: true },
        { name: 'longitude', label: 'Boylam', type: 'number', required: true },
      ],
    },
    { name: 'image', label: 'Görsel', type: 'upload', relationTo: 'media' },
    {
      name: 'isActive',
      label: 'Aktif',
      type: 'checkbox',
      defaultValue: true,
      index: true,
      admin: { position: 'sidebar' },
    },
  ],
}
