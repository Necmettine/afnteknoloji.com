import type { Block } from 'payload'

import { formField } from '../../fields/form'

/** franchising.application-form — "Şimdi Başvurun": the franchise application form under a heading. */
export const FranchisingApplicationForm: Block = {
  slug: 'franchisingApplicationForm',
  interfaceName: 'FranchisingApplicationFormBlock',
  labels: { singular: 'Franchising - Başvuru Formu', plural: 'Franchising - Başvuru Formu' },
  fields: [
    { name: 'title', label: 'Başlık', type: 'text' },
    {
      name: 'text',
      label: 'Açıklama',
      type: 'textarea',
      admin: { description: 'Başvurular panelde Formlar altında listelenir.' },
    },
    formField(),
  ],
}
