import type { Block } from 'payload'

import { formField } from '../../fields/form'

/**
 * contact.main — the whole contact page: title over the map, the contact form, the contact
 * details and social accounts. Phone, email, address, map and socials are site settings, not
 * fields here.
 */
export const ContactMain: Block = {
  slug: 'contactMain',
  interfaceName: 'ContactMainBlock',
  labels: { singular: 'İletişim - Ana Bölüm', plural: 'İletişim - Ana Bölüm' },
  fields: [
    {
      name: 'title',
      label: 'Başlık',
      type: 'text',
      admin: { description: 'Boş bırakılırsa sayfa adı kullanılır.' },
    },
    { name: 'form_eyebrow', label: 'Form Üst Başlığı', type: 'text' },
    {
      name: 'form_title',
      label: 'Form Başlığı',
      type: 'text',
      admin: { description: '**çift yıldız** arasındaki kısım soluk renkte gösterilir.' },
    },
    formField({ description: 'Konular formun "Konu" alanında düzenlenir.' }),
  ],
}
