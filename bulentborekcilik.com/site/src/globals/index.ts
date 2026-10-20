import type { Field, GlobalConfig } from 'payload'

import { adminField, anyone, editors } from '../access'
import { buttonField } from '../fields/button'

const menuItem: Field[] = [
  {
    type: 'row',
    fields: [
      { name: 'title', label: 'Başlık', type: 'text' },
      { name: 'page', label: 'Sayfa', type: 'relationship', relationTo: 'pages' },
      { name: 'url', label: 'veya Link', type: 'text' },
      { name: 'newTab', label: 'Yeni sekme', type: 'checkbox' },
    ],
  },
]

const menu = (name: string, label: string, nested = false): Field => ({
  name,
  label,
  type: 'array',
  localized: true,
  admin: { initCollapsed: true },
  fields: nested ? [...menuItem, { name: 'children', label: 'Alt Menü', type: 'array', fields: menuItem }] : menuItem,
})

export const Menus: GlobalConfig = {
  slug: 'menus',
  label: 'Menüler',
  admin: { group: 'İçerik' },
  access: { read: anyone, update: editors },
  fields: [
    menu('headerLeft', 'Üst Menü (Sol)', true),
    menu('headerRight', 'Üst Menü (Sağ)', true),
    menu('footer', 'Alt Menü'),
    menu('law', 'Yasal Metinler'),
  ],
}

export const Settings: GlobalConfig = {
  slug: 'settings',
  label: 'Ayarlar',
  admin: { group: 'Yönetim' },
  access: { read: anyone, update: editors },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          name: 'general',
          label: 'Genel',
          fields: [
            {
              type: 'row',
              fields: [
                { name: 'logo', label: 'Site Logosu', type: 'upload', relationTo: 'media' },
                { name: 'favicon', label: 'Favicon', type: 'upload', relationTo: 'media' },
                { name: 'defaultImage', label: 'Varsayılan Görsel', type: 'upload', relationTo: 'media' },
              ],
            },
            {
              type: 'row',
              fields: [
                { name: 'phone', label: 'Telefon', type: 'text' },
                { name: 'email', label: 'E-posta', type: 'email' },
              ],
            },
            { name: 'address', label: 'Adres', type: 'textarea' },
            { name: 'mapsUrl', label: 'Yol Tarifi Linki', type: 'text' },
            {
              type: 'row',
              fields: [
                { name: 'mapLatitude', label: 'Harita Enlem', type: 'number' },
                { name: 'mapLongitude', label: 'Harita Boylam', type: 'number' },
              ],
            },
            {
              name: 'footer',
              label: 'Footer Metinleri',
              type: 'group',
              localized: true,
              fields: [
                {
                  type: 'row',
                  fields: [
                    { name: 'phoneLabel', label: 'Telefon Başlığı', type: 'text' },
                    { name: 'emailLabel', label: 'E-posta Başlığı', type: 'text' },
                    { name: 'addressLabel', label: 'Adres Başlığı', type: 'text' },
                  ],
                },
                {
                  type: 'row',
                  fields: [
                    { name: 'contactEyebrow', label: 'İletişim Formu Üst Başlık', type: 'text' },
                    { name: 'contactTitle', label: 'İletişim Formu Başlık', type: 'text' },
                    { name: 'contactHighlight', label: 'Başlık Devamı', type: 'text' },
                  ],
                },
              ],
            },
            {
              name: 'campaign',
              label: 'Kampanya Kartı',
              type: 'group',
              fields: [
                {
                  type: 'row',
                  fields: [
                    { name: 'enabled', label: "Footer'da göster", type: 'checkbox' },
                    { name: 'endsAt', label: 'Bitiş Tarihi', type: 'date', admin: { date: { pickerAppearance: 'dayAndTime' } } },
                  ],
                },
                {
                  type: 'row',
                  fields: [
                    { name: 'badge', label: 'Rozet', type: 'text', localized: true },
                    { name: 'title', label: 'Başlık', type: 'text', localized: true },
                    { name: 'offer', label: 'Kampanya Metni', type: 'text', localized: true },
                    { name: 'endText', label: 'Süre Bitince', type: 'text', localized: true },
                  ],
                },
              ],
            },
            { name: 'subscribeNotice', label: 'Bülten Aydınlatma Metni', type: 'richText', localized: true },
          ],
        },
        {
          name: 'seo',
          label: 'SEO',
          fields: [
            {
              type: 'row',
              fields: [
                { name: 'titleBefore', label: 'Başlık Öneki', type: 'checkbox', admin: { description: 'Site adı sayfa başlığının önüne mi gelsin?' } },
                { name: 'title', label: 'Site Adı', type: 'text', localized: true },
                { name: 'separator', label: 'Ayraç', type: 'text', defaultValue: '-', localized: true },
              ],
            },
            { name: 'description', label: 'Varsayılan Açıklama', type: 'textarea', localized: true },
            { name: 'keywords', label: 'Anahtar Kelimeler', type: 'text', hasMany: true, localized: true },
            { name: 'ogImage', label: 'Varsayılan Paylaşım Görseli', type: 'upload', relationTo: 'media' },
            {
              type: 'row',
              fields: [
                { name: 'twitterCard', label: 'Twitter Kartı', type: 'text', defaultValue: 'summary_large_image' },
                { name: 'twitterSite', label: 'Twitter Hesabı', type: 'text' },
                { name: 'schemaType', label: 'Şema Tipi', type: 'text', defaultValue: 'WebPage' },
              ],
            },
            { name: 'robotsTxt', label: 'robots.txt', type: 'code', admin: { language: 'plaintext' } },
          ],
        },
        {
          name: 'social',
          label: 'Sosyal Medya',
          fields: [
            {
              name: 'accounts',
              label: 'Hesaplar',
              type: 'array',
              fields: [
                {
                  type: 'row',
                  fields: [
                    {
                      name: 'platform',
                      label: 'Platform',
                      type: 'select',
                      options: [
                        { label: 'Instagram', value: 'instagram' },
                        { label: 'Facebook', value: 'facebook' },
                        { label: 'X (Twitter)', value: 'twitter-x' },
                        { label: 'YouTube', value: 'youtube' },
                        { label: 'LinkedIn', value: 'linkedin' },
                        { label: 'TikTok', value: 'tiktok' },
                        { label: 'WhatsApp', value: 'whatsapp' },
                      ],
                    },
                    { name: 'url', label: 'Adres', type: 'text', required: true },
                  ],
                },
              ],
            },
          ],
        },
        {
          name: 'cookie',
          label: 'Çerez',
          fields: [
            { name: 'title', label: 'Başlık', type: 'text', localized: true },
            { name: 'description', label: 'Açıklama', type: 'textarea', localized: true },
            { ...buttonField({ name: 'privacyPolicy', label: 'Gizlilik Politikası Butonu' }), localized: true } as Field,
            { ...buttonField({ name: 'cookiePolicy', label: 'Çerez Politikası Butonu' }), localized: true } as Field,
          ],
        },
        {
          name: 'scripts',
          label: 'Kodlar',
          admin: { description: 'Analytics, GTM vb. Yalnız yöneticiler değiştirebilir; çerez onayından sonra yüklenir.' },
          access: { update: adminField },
          fields: [
            { name: 'head', label: '<head> içine', type: 'code', admin: { language: 'html' } },
            { name: 'body', label: '<body> başına', type: 'code', admin: { language: 'html' } },
            { name: 'footer', label: '<body> sonuna', type: 'code', admin: { language: 'html' } },
          ],
        },
        {
          name: 'email',
          label: 'E-posta',
          admin: { description: 'SMTP sunucu bilgileri güvenlik için Vercel ortam değişkenlerindedir.' },
          fields: [
            { name: 'orders', label: 'Sipariş Bildirimi Alıcıları', type: 'text', hasMany: true },
            { name: 'forms', label: 'Form Bildirimi Alıcıları (varsayılan)', type: 'text', hasMany: true },
          ],
        },
      ],
    },
  ],
}
