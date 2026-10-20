import type { Block } from 'payload'

/** home.dealers — the dealer map; dealers come from the Bayiler collection at render time. */
export const HomeDealers: Block = {
  slug: 'homeDealers',
  interfaceName: 'HomeDealersBlock',
  labels: { singular: 'Anasayfa - Bayilerimiz', plural: 'Anasayfa - Bayilerimiz' },
  fields: [
    {
      name: 'title',
      label: 'Başlık',
      type: 'text',
      admin: { description: 'Bayiler panelde Bayiler altından yönetilir.' },
    },
  ],
}
