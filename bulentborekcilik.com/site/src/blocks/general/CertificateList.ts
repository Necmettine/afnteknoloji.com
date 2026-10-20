import type { Block } from 'payload'

import { CATEGORIES } from '../../fields/relations'

/** general.certificate-list — the certificates listing; records are managed under Sertifikalar. */
export const GeneralCertificateList: Block = {
  slug: 'generalCertificateList',
  interfaceName: 'GeneralCertificateListBlock',
  labels: { singular: 'Genel - Sertifika Listesi', plural: 'Genel - Sertifika Listesi' },
  fields: [
    {
      name: 'category_ids',
      label: 'Kategoriler',
      type: 'relationship',
      relationTo: CATEGORIES,
      hasMany: true,
      filterOptions: { type: { equals: 'certificate' } },
      admin: {
        description:
          "Boş bırakılırsa tüm sertifikalar listelenir. Seçilirse yalnızca bu kategoriler ve pill'leri gösterilir. " +
          'Sertifikalar ve kategorileri panelde İçerik > Sertifikalar altından yönetilir.',
      },
    },
  ],
}
