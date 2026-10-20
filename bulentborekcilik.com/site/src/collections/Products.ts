import type { CollectionConfig } from 'payload'

import { publicContent } from '../access'
import { slugField } from '../fields/slug'

export const variantTypeOptions = [
  { label: 'Tepsi', value: 'tray' },
  { label: 'Kilo', value: 'kilogram' },
  { label: 'Adet', value: 'piece' },
]

export const Products: CollectionConfig = {
  slug: 'products',
  labels: { singular: 'Ürün', plural: 'Ürünler' },
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'isBestSeller', 'isActive'],
    group: 'Kurumsal',
  },
  access: publicContent,
  orderable: true,
  defaultSort: '_order',
  fields: [
    { name: 'name', label: 'Ürün Adı', type: 'text', required: true, localized: true },
    slugField('name'),
    { name: 'badge', label: 'Rozet', type: 'text', localized: true },
    { name: 'description', label: 'Açıklama', type: 'textarea', localized: true },
    { name: 'image', label: 'Görsel', type: 'upload', relationTo: 'media' },
    {
      name: 'variants',
      label: 'Varyantlar',
      type: 'join',
      collection: 'product-variants',
      on: 'product',
      defaultSort: '_order',
    },
    {
      name: 'isBestSeller',
      label: 'En Çok Satanlarda Göster',
      type: 'checkbox',
      defaultValue: false,
      admin: { position: 'sidebar' },
    },
    {
      name: 'isActive',
      label: 'Aktif',
      type: 'checkbox',
      defaultValue: true,
      admin: { position: 'sidebar' },
    },
  ],
}

export const ProductVariants: CollectionConfig = {
  slug: 'product-variants',
  labels: { singular: 'Ürün Varyantı', plural: 'Ürün Varyantları' },
  admin: {
    useAsTitle: 'label',
    defaultColumns: ['label', 'product', 'type', 'price', 'isActive'],
    group: 'Kurumsal',
  },
  access: publicContent,
  orderable: true,
  defaultSort: '_order',
  hooks: {
    beforeChange: [
      ({ data }) => {
        const amount =
          data.type === 'tray' ? `${data.trays ?? 1} Tepsi` : data.type === 'piece' ? `${data.pieces ?? 1} Adet` : null
        const weight = data.weight ? `${String(data.weight).replace('.', ',')} KG` : null
        data.label = [amount, weight].filter(Boolean).join(' · ') || 'Varyant'
        return data
      },
    ],
  },
  fields: [
    { name: 'product', label: 'Ürün', type: 'relationship', relationTo: 'products', required: true, index: true },
    { name: 'label', type: 'text', admin: { hidden: true } },
    { name: 'type', label: 'Tip', type: 'select', required: true, options: variantTypeOptions },
    {
      type: 'row',
      fields: [
        { name: 'weight', label: 'Ağırlık (KG)', type: 'number' },
        {
          name: 'trays',
          label: 'Tepsi Sayısı',
          type: 'number',
          admin: { condition: (_, s) => s?.type === 'tray' },
        },
        {
          name: 'pieces',
          label: 'Adet',
          type: 'number',
          admin: { condition: (_, s) => s?.type === 'piece' },
        },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'slices', label: 'Dilim', type: 'text' },
        { name: 'people', label: 'Kişilik', type: 'text' },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'price', label: 'Fiyat (₺)', type: 'number', required: true, min: 0 },
        { name: 'deposit', label: 'Depozito (₺)', type: 'number', min: 0 },
      ],
    },
    { name: 'image', label: 'Görsel', type: 'upload', relationTo: 'media' },
    { name: 'isActive', label: 'Aktif', type: 'checkbox', defaultValue: true, admin: { position: 'sidebar' } },
  ],
}
