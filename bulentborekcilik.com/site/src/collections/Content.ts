import type { CollectionConfig } from 'payload'

import { publicContent } from '../access'
import { slugField } from '../fields/slug'
import { pageBlocks } from '../blocks'

const published = {
  name: 'publishedAt',
  label: 'Yayın Tarihi',
  type: 'date',
  index: true,
  admin: { position: 'sidebar', date: { pickerAppearance: 'dayAndTime' } },
} as const

export const Categories: CollectionConfig = {
  slug: 'categories',
  labels: { singular: 'Kategori', plural: 'Kategoriler' },
  admin: { useAsTitle: 'title', group: 'İçerik', defaultColumns: ['title', 'type'] },
  access: publicContent,
  orderable: true,
  defaultSort: '_order',
  fields: [
    { name: 'title', label: 'Başlık', type: 'text', required: true, localized: true },
    slugField('title'),
    {
      name: 'type',
      label: 'Tür',
      type: 'select',
      required: true,
      options: [
        { label: 'Blog', value: 'post' },
        { label: 'Sertifika', value: 'certificate' },
      ],
    },
  ],
}

export const Posts: CollectionConfig = {
  slug: 'posts',
  labels: { singular: 'Yazı', plural: 'Haber & Blog' },
  admin: { useAsTitle: 'title', group: 'İçerik', defaultColumns: ['title', 'publishedAt', '_status'] },
  access: publicContent,
  versions: { drafts: true, maxPerDoc: 20 },
  defaultSort: '-publishedAt',
  fields: [
    { name: 'title', label: 'Başlık', type: 'text', required: true, localized: true },
    slugField('title'),
    { name: 'cover', label: 'Kapak Görseli', type: 'upload', relationTo: 'media' },
    { name: 'body', label: 'İçerik', type: 'richText', localized: true },
    {
      name: 'categories',
      label: 'Kategoriler',
      type: 'relationship',
      relationTo: 'categories',
      hasMany: true,
      filterOptions: { type: { equals: 'post' } },
      admin: { position: 'sidebar' },
    },
    published,
  ],
}

export const Certificates: CollectionConfig = {
  slug: 'certificates',
  labels: { singular: 'Sertifika', plural: 'Sertifikalar' },
  admin: { useAsTitle: 'title', group: 'Kurumsal' },
  access: publicContent,
  orderable: true,
  defaultSort: '_order',
  fields: [
    { name: 'title', label: 'Başlık', type: 'text', required: true, localized: true },
    { name: 'image', label: 'Görsel', type: 'upload', relationTo: 'media' },
    { name: 'file', label: 'Dosya (PDF)', type: 'upload', relationTo: 'media' },
    {
      name: 'categories',
      label: 'Kategoriler',
      type: 'relationship',
      relationTo: 'categories',
      hasMany: true,
      filterOptions: { type: { equals: 'certificate' } },
    },
  ],
}

export const Pages: CollectionConfig = {
  slug: 'pages',
  labels: { singular: 'Sayfa', plural: 'Sayfalar' },
  admin: {
    useAsTitle: 'title',
    group: 'İçerik',
    defaultColumns: ['title', 'slug', 'placeholder', '_status'],
  },
  access: publicContent,
  versions: { drafts: true, maxPerDoc: 30 },
  orderable: true,
  defaultSort: '_order',
  fields: [
    { name: 'title', label: 'Başlık', type: 'text', required: true, localized: true },
    {
      name: 'slug',
      label: 'Kısa Adres (slug)',
      type: 'text',
      required: true,
      localized: true,
      index: true,
      admin: { position: 'sidebar', description: 'Anasayfa için "/" yazın.' },
    },
    { name: 'parent', label: 'Üst Sayfa', type: 'relationship', relationTo: 'pages', admin: { position: 'sidebar' } },
    {
      name: 'placeholder',
      label: 'Sistem Anahtarı',
      type: 'text',
      unique: true,
      admin: {
        position: 'sidebar',
        description: 'Kodun bu sayfayı bulması için (ör. pastry-order, franchising). Değiştirmeyin.',
      },
    },
    {
      name: 'layout',
      label: 'Sayfa Blokları',
      type: 'blocks',
      localized: true,
      blocks: pageBlocks,
    },
    published,
  ],
}
