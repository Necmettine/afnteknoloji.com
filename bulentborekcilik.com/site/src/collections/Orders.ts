import type { CollectionConfig } from 'payload'

import { admins, operations } from '../access'

export const orderStatusOptions = [
  { label: 'Yeni', value: 'new' },
  { label: 'Onaylandı', value: 'confirmed' },
  { label: 'Şubeye İletildi', value: 'forwarded' },
  { label: 'İptal', value: 'cancelled' },
]

/**
 * Orders come only from the site's checkout (server side, overrideAccess); the panel
 * can read them and move the status, and every status change is kept in `activity`.
 */
export const Orders: CollectionConfig = {
  slug: 'orders',
  labels: { singular: 'Sipariş', plural: 'Siparişler' },
  admin: {
    useAsTitle: 'number',
    defaultColumns: ['number', 'status', 'name', 'dealerName', 'total', 'createdAt'],
    listSearchableFields: ['number', 'name', 'phone', 'email', 'dealerName'],
    group: 'Kurumsal',
  },
  access: {
    read: operations,
    create: () => false,
    update: operations,
    delete: admins,
  },
  defaultSort: '-createdAt',
  hooks: {
    beforeChange: [
      async ({ data, operation, originalDoc, req }) => {
        if (operation === 'create' && !data.number) {
          const year = new Date().getFullYear()
          const last = await req.payload.find({
            collection: 'orders',
            where: { number: { like: `BB-${year}-` } },
            sort: '-number',
            limit: 1,
            depth: 0,
            req,
          })
          const seq = Number(last.docs[0]?.number?.split('-')[2] ?? 0) + 1
          data.number = `BB-${year}-${String(seq).padStart(5, '0')}`
        }

        if (operation === 'update' && originalDoc && data.status && data.status !== originalDoc.status) {
          data.activity = [
            ...(originalDoc.activity ?? []),
            {
              fromStatus: originalDoc.status,
              toStatus: data.status,
              reason: data.statusReason || null,
              user: req.user?.id ?? null,
              at: new Date().toISOString(),
            },
          ]
          data.statusReason = null
        }

        return data
      },
    ],
  },
  fields: [
    {
      type: 'row',
      fields: [
        { name: 'number', label: 'Sipariş No', type: 'text', unique: true, admin: { readOnly: true } },
        { name: 'status', label: 'Durum', type: 'select', required: true, defaultValue: 'new', options: orderStatusOptions, index: true },
      ],
    },
    {
      name: 'statusReason',
      label: 'Durum Değişikliği Notu',
      type: 'text',
      admin: { description: 'Durumu değiştirirken isteğe bağlı not; geçmişe yazılır.' },
    },
    {
      type: 'collapsible',
      label: 'Müşteri',
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'name', label: 'Ad Soyad', type: 'text', required: true },
            { name: 'phone', label: 'Telefon', type: 'text', required: true },
            { name: 'email', label: 'E-posta', type: 'email', required: true },
          ],
        },
        { name: 'address', label: 'Adres', type: 'textarea', required: true },
        {
          type: 'row',
          fields: [
            { name: 'province', label: 'İl', type: 'text', required: true },
            { name: 'district', label: 'İlçe', type: 'text', required: true },
          ],
        },
        { name: 'message', label: 'Not', type: 'textarea' },
        { name: 'consent', label: 'KVKK Onayı', type: 'checkbox', defaultValue: false },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'dealer', label: 'Bayi', type: 'relationship', relationTo: 'dealers' },
        { name: 'dealerName', label: 'Bayi Adı (sipariş anı)', type: 'text', required: true },
      ],
    },
    {
      name: 'items',
      label: 'Kalemler',
      type: 'array',
      required: true,
      minRows: 1,
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'variant', label: 'Varyant', type: 'relationship', relationTo: 'product-variants' },
            { name: 'productName', label: 'Ürün', type: 'text', required: true },
            { name: 'variantLabel', label: 'Varyant', type: 'text', required: true },
            { name: 'portion', label: 'Porsiyon', type: 'text' },
          ],
        },
        {
          type: 'row',
          fields: [
            { name: 'unitPrice', label: 'Birim Fiyat', type: 'number', required: true },
            { name: 'deposit', label: 'Depozito', type: 'number', defaultValue: 0 },
            { name: 'quantity', label: 'Adet', type: 'number', required: true, min: 1, max: 99 },
            { name: 'total', label: 'Tutar', type: 'number', required: true },
          ],
        },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'subtotal', label: 'Ara Toplam', type: 'number', required: true },
        { name: 'depositTotal', label: 'Depozito Toplamı', type: 'number', defaultValue: 0 },
        { name: 'total', label: 'Genel Toplam', type: 'number', required: true },
      ],
    },
    {
      name: 'activity',
      label: 'Durum Geçmişi',
      type: 'array',
      admin: { readOnly: true, initCollapsed: true },
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'fromStatus', label: 'Önceki', type: 'select', options: orderStatusOptions },
            { name: 'toStatus', label: 'Yeni', type: 'select', options: orderStatusOptions },
            { name: 'user', label: 'Kullanıcı', type: 'relationship', relationTo: 'users' },
            { name: 'at', label: 'Tarih', type: 'date', admin: { date: { pickerAppearance: 'dayAndTime' } } },
          ],
        },
        { name: 'reason', label: 'Not', type: 'text' },
      ],
    },
    {
      type: 'collapsible',
      label: 'Teknik',
      admin: { initCollapsed: true },
      fields: [
        { name: 'locale', type: 'text', admin: { readOnly: true } },
        { name: 'url', type: 'text', admin: { readOnly: true } },
        { name: 'ip', type: 'text', admin: { readOnly: true } },
        { name: 'userAgent', type: 'textarea', admin: { readOnly: true } },
      ],
    },
  ],
}
