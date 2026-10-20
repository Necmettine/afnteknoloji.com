import type { Field } from 'payload'

const map: Record<string, string> = { ç: 'c', ğ: 'g', ı: 'i', İ: 'i', ö: 'o', ş: 's', ü: 'u', â: 'a', î: 'i', û: 'u' }

export const slugify = (value: string): string =>
  value
    .replace(/[çğıİöşüâîû]/gi, (c) => map[c] ?? map[c.toLowerCase()] ?? c)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')

/** Localized slug, filled from `source` when left empty. */
export const slugField = (source: string): Field => ({
  name: 'slug',
  label: 'Kısa Adres (slug)',
  type: 'text',
  localized: true,
  index: true,
  admin: { position: 'sidebar', description: 'Boş bırakılırsa başlıktan üretilir.' },
  hooks: {
    beforeValidate: [
      ({ value, siblingData }) =>
        value ? slugify(String(value)) : siblingData?.[source] ? slugify(String(siblingData[source])) : value,
    ],
  },
})
