import type { Block } from 'payload'

import { buttonField } from '../../fields/button'

/** general.news — the latest four news/blog posts with category pills (posts computed at render). */
export const GeneralNews: Block = {
  slug: 'generalNews',
  interfaceName: 'GeneralNewsBlock',
  labels: { singular: 'Genel - Haberler', plural: 'Genel - Haberler' },
  fields: [
    { name: 'title', label: 'Başlık', type: 'text' },
    {
      name: 'title_highlight',
      label: 'Başlık - Vurgu',
      type: 'text',
      admin: { description: 'Başlığın ardından kalın gösterilir.' },
    },
    buttonField({ description: 'Boş bırakılırsa Haber & Blog sayfasına gider.' }),
  ],
}
