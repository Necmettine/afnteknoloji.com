import { postgresAdapter } from '@payloadcms/db-postgres'
import { nodemailerAdapter } from '@payloadcms/email-nodemailer'
import { redirectsPlugin } from '@payloadcms/plugin-redirects'
import { seoPlugin } from '@payloadcms/plugin-seo'
import { EXPERIMENTAL_TableFeature, lexicalEditor } from '@payloadcms/richtext-lexical'
import { vercelBlobStorage } from '@payloadcms/storage-vercel-blob'
import { tr } from '@payloadcms/translations/languages/tr'
import path from 'path'
import { buildConfig } from 'payload'
import sharp from 'sharp'
import { fileURLToPath } from 'url'

import { editors } from './access'
import { Categories, Certificates, Pages, Posts } from './collections/Content'
import { Dealers } from './collections/Dealers'
import { FormSubmissions, Forms, PrivateFiles, Subscribers } from './collections/Forms'
import { Media } from './collections/Media'
import { Orders } from './collections/Orders'
import { ProductVariants, Products } from './collections/Products'
import { Users } from './collections/Users'
import { Menus, Settings } from './globals'
import { migrations } from './migrations'
import { revalidateAfterChange, revalidateAfterDelete, revalidateGlobal } from './hooks/revalidate'
import type { CollectionConfig } from 'payload'

/** Content the site shows clears the site cache when it changes; private records do not. */
const PRIVATE = new Set(['orders', 'form-submissions', 'private-files', 'subscribers', 'users'])
const withRevalidation = (collections: CollectionConfig[]) =>
  collections.map((c) =>
    PRIVATE.has(c.slug)
      ? c
      : {
          ...c,
          hooks: {
            ...c.hooks,
            afterChange: [...(c.hooks?.afterChange ?? []), revalidateAfterChange],
            afterDelete: [...(c.hooks?.afterDelete ?? []), revalidateAfterDelete],
          },
        },
  )

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  serverURL: process.env.NEXT_PUBLIC_SERVER_URL || '',
  routes: { admin: '/cp' },
  admin: {
    user: Users.slug,
    meta: { titleSuffix: ' · Bülent Börekçilik' },
    importMap: { baseDir: path.resolve(dirname) },
  },
  i18n: { supportedLanguages: { tr }, fallbackLanguage: 'tr' },
  localization: {
    locales: [
      { code: 'tr', label: 'Türkçe' },
      { code: 'en', label: 'English' },
    ],
    defaultLocale: 'tr',
    fallback: true,
  },
  collections: withRevalidation([
    Pages,
    Posts,
    Categories,
    Media,
    Products,
    ProductVariants,
    Dealers,
    Certificates,
    Orders,
    Forms,
    FormSubmissions,
    PrivateFiles,
    Subscribers,
    Users,
  ]),
  globals: [Menus, Settings].map((g) => ({ ...g, hooks: { ...g.hooks, afterChange: [...(g.hooks?.afterChange ?? []), revalidateGlobal] } })),
  // Tables: the KVKK texts carry tables (data categories, retention periods).
  editor: lexicalEditor({ features: ({ defaultFeatures }) => [...defaultFeatures, EXPERIMENTAL_TableFeature()] }),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: { outputFile: path.resolve(dirname, 'payload-types.ts') },
  db: postgresAdapter({
    pool: { connectionString: process.env.DATABASE_URL || '' },
    // Schema changes go through migrations (src/migrations) in production, never push.
    push: process.env.NODE_ENV !== 'production' && !process.env.PAYLOAD_NO_PUSH,
    prodMigrations: migrations,
  }),
  email: process.env.SMTP_HOST
    ? nodemailerAdapter({
        defaultFromAddress: process.env.SMTP_FROM || 'noreply@bulentborekcilik.com',
        defaultFromName: 'Bülent Börekçilik',
        transportOptions: {
          host: process.env.SMTP_HOST,
          port: Number(process.env.SMTP_PORT || 587),
          secure: false,
          requireTLS: true,
          auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
        },
      })
    : undefined,
  sharp,
  plugins: [
    vercelBlobStorage({
      enabled: Boolean(process.env.BLOB_READ_WRITE_TOKEN),
      // Public images straight from the Blob CDN; CVs stay behind the panel's access check.
      collections: {
        media: { disablePayloadAccessControl: true },
        'private-files': { prefix: 'private' },
      } as Record<string, { prefix?: string; disablePayloadAccessControl?: true }>,
      token: process.env.BLOB_READ_WRITE_TOKEN,
      // No random suffix: Payload's image-size URLs are built from the filename alone, so a suffixed
      // blob name breaks every srcset entry. Payload already keeps filenames unique.
      addRandomSuffix: false,
    }),
    redirectsPlugin({
      collections: ['pages', 'posts'],
      overrides: {
        labels: { singular: 'Yönlendirme', plural: 'Yönlendirmeler' },
        admin: { group: 'Yönetim' },
        access: { read: () => true, create: editors, update: editors, delete: editors },
      },
      redirectTypes: ['301', '302'],
    }),
    seoPlugin({
      collections: ['pages', 'posts'],
      uploadsCollection: 'media',
      tabbedUI: true,
    }),
  ],
})
