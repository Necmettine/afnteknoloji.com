import type { CollectionConfig } from 'payload'

import { admins, anyone, editors, operations } from '../access'

export const formFieldTypes = [
  { label: 'Metin', value: 'text' },
  { label: 'E-posta', value: 'email' },
  { label: 'Telefon', value: 'phone' },
  { label: 'Uzun Metin', value: 'textarea' },
  { label: 'Sayı', value: 'number' },
  { label: 'Seçim Listesi', value: 'select' },
  { label: 'Onay Kutusu', value: 'checkbox' },
  { label: 'Dosya', value: 'file' },
  { label: 'Ülke', value: 'country' },
  { label: 'İl', value: 'province' },
  { label: 'İlçe (İl alanına bağlı)', value: 'district' },
  { label: 'Pozisyon (Kariyer sayfasındaki ilanlar)', value: 'position' },
]

/** Forms the site renders (contact, franchising, career…); submissions land in `form-submissions`. */
export const Forms: CollectionConfig = {
  slug: 'forms',
  labels: { singular: 'Form', plural: 'Formlar' },
  admin: { useAsTitle: 'name', group: 'Formlar', defaultColumns: ['name', 'key', 'isActive'] },
  access: { read: anyone, create: admins, update: editors, delete: admins },
  fields: [
    {
      type: 'row',
      fields: [
        { name: 'name', label: 'Form Adı', type: 'text', required: true },
        { name: 'key', label: 'Anahtar', type: 'text', required: true, unique: true },
      ],
    },
    {
      name: 'fields',
      label: 'Alanlar',
      type: 'array',
      admin: { initCollapsed: true },
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'key', label: 'Alan Anahtarı', type: 'text', required: true },
            { name: 'type', label: 'Tip', type: 'select', required: true, options: formFieldTypes },
            {
              name: 'width',
              label: 'Genişlik',
              type: 'select',
              defaultValue: 'full',
              options: [
                { label: 'Tam', value: 'full' },
                { label: 'Yarım', value: 'half' },
              ],
            },
            { name: 'required', label: 'Zorunlu', type: 'checkbox' },
          ],
        },
        {
          type: 'row',
          fields: [
            { name: 'label', label: 'Etiket', type: 'text', localized: true },
            { name: 'placeholder', label: 'Yer Tutucu', type: 'text', localized: true },
          ],
        },
        { name: 'help', label: 'Yardım Metni', type: 'text', localized: true },
        {
          name: 'options',
          label: 'Seçenekler',
          type: 'array',
          admin: { condition: (_, s) => s?.type === 'select' },
          fields: [
            {
              type: 'row',
              fields: [
                { name: 'value', label: 'Değer', type: 'text', required: true },
                { name: 'label', label: 'Etiket', type: 'text', localized: true },
              ],
            },
          ],
        },
        { name: 'multiple', label: 'Çoklu Seçim', type: 'checkbox', admin: { condition: (_, s) => s?.type === 'select' } },
        {
          name: 'consent',
          label: 'Onay Metni',
          type: 'group',
          admin: {
            condition: (_, s) => s?.type === 'checkbox',
            description: 'Etikette {link} yazan yer bu bağlantıya dönüşür; tıklanınca metin açılır.',
          },
          fields: [
            { name: 'linkText', label: 'Bağlantı Metni', type: 'text', localized: true },
            { name: 'content', label: 'Metin', type: 'richText', localized: true },
          ],
        },
        {
          name: 'showWhen',
          label: 'Görünürlük',
          type: 'group',
          admin: { description: 'Doluysa alan yalnız bu koşulda gösterilir.' },
          fields: [
            {
              type: 'row',
              fields: [
                { name: 'field', label: 'Alan Anahtarı', type: 'text' },
                {
                  name: 'operator',
                  label: 'Koşul',
                  type: 'select',
                  defaultValue: 'equals',
                  options: [
                    { label: 'Eşitse', value: 'equals' },
                    { label: 'Eşit değilse', value: 'not_equals' },
                  ],
                },
                { name: 'value', label: 'Değer', type: 'text' },
              ],
            },
          ],
        },
      ],
    },
    { name: 'submitLabel', label: 'Gönder Butonu', type: 'text', localized: true },
    {
      name: 'success',
      label: 'Başarı Mesajı',
      type: 'group',
      fields: [
        { name: 'title', label: 'Başlık', type: 'text', localized: true },
        { name: 'message', label: 'Mesaj', type: 'textarea', localized: true },
      ],
    },
    {
      name: 'notify',
      label: 'Bildirim Alıcıları',
      type: 'text',
      hasMany: true,
      admin: { description: 'Boşsa Ayarlar > E-posta > Form Alıcıları kullanılır.' },
    },
    { name: 'notifySubject', label: 'Bildirim Konusu', type: 'text', localized: true },
    {
      name: 'thankYou',
      label: 'Gönderene Teşekkür Maili',
      type: 'group',
      fields: [
        { name: 'enabled', label: 'Gönder', type: 'checkbox', defaultValue: true },
        { name: 'subject', label: 'Konu', type: 'text', localized: true },
        { name: 'message', label: 'Mesaj', type: 'textarea', localized: true },
      ],
    },
    { name: 'isActive', label: 'Aktif', type: 'checkbox', defaultValue: true, admin: { position: 'sidebar' } },
  ],
}

export const FormSubmissions: CollectionConfig = {
  slug: 'form-submissions',
  labels: { singular: 'Form Başvurusu', plural: 'Form Başvuruları' },
  admin: {
    useAsTitle: 'number',
    group: 'Formlar',
    defaultColumns: ['number', 'formName', 'status', 'createdAt'],
  },
  access: { read: operations, create: () => false, update: operations, delete: admins },
  defaultSort: '-createdAt',
  fields: [
    {
      type: 'row',
      fields: [
        { name: 'number', label: 'No', type: 'text', unique: true, admin: { readOnly: true } },
        { name: 'form', label: 'Form', type: 'relationship', relationTo: 'forms' },
        { name: 'formName', label: 'Form Adı', type: 'text', admin: { readOnly: true } },
        {
          name: 'status',
          label: 'Durum',
          type: 'select',
          defaultValue: 'new',
          options: [
            { label: 'Yeni', value: 'new' },
            { label: 'Okundu', value: 'read' },
            { label: 'Arşiv', value: 'archived' },
          ],
        },
      ],
    },
    { name: 'entries', label: 'Yanıtlar', type: 'json', admin: { readOnly: true } },
    { name: 'files', label: 'Dosyalar', type: 'upload', relationTo: 'private-files', hasMany: true },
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

/** CVs and other visitor uploads: never public, downloadable only from the panel. */
export const PrivateFiles: CollectionConfig = {
  slug: 'private-files',
  labels: { singular: 'Özel Dosya', plural: 'Özel Dosyalar' },
  admin: { group: 'Formlar', hidden: ({ user }) => !user?.roles?.includes('admin') },
  access: { read: operations, create: () => false, update: admins, delete: admins },
  upload: {
    mimeTypes: ['application/pdf', 'image/*', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'],
  },
  fields: [],
}

export const Subscribers: CollectionConfig = {
  slug: 'subscribers',
  labels: { singular: 'Abone', plural: 'Bülten Aboneleri' },
  admin: { useAsTitle: 'email', group: 'Yönetim', defaultColumns: ['email', 'phone', 'unsubscribedAt', 'createdAt'] },
  access: { read: operations, create: () => false, update: admins, delete: admins },
  defaultSort: '-createdAt',
  fields: [
    { name: 'email', label: 'E-posta', type: 'email', required: true, unique: true },
    { name: 'phone', label: 'Telefon', type: 'text' },
    { name: 'unsubscribeToken', type: 'text', required: true, index: true, admin: { hidden: true } },
    { name: 'unsubscribedAt', label: 'Ayrılma Tarihi', type: 'date', admin: { readOnly: true } },
    { name: 'fields', type: 'json', admin: { readOnly: true } },
    { name: 'locale', type: 'text', admin: { readOnly: true } },
    { name: 'url', type: 'text', admin: { readOnly: true } },
    { name: 'ip', type: 'text', admin: { readOnly: true } },
  ],
}
