import type { Block } from 'payload'

import { formField } from '../../fields/form'

/**
 * pastry-order.products — "Ürünlerimiz": a tab per variant type listing the products sold that
 * way (computed at render time), and a "Kurumsal Sipariş" tab with the corporate order form.
 */
export const PastryOrderProducts: Block = {
  slug: 'pastryOrderProducts',
  interfaceName: 'PastryOrderProductsBlock',
  labels: { singular: 'Börek Siparişi - Ürünler', plural: 'Börek Siparişi - Ürünler' },
  fields: [
    {
      name: 'title',
      label: 'Başlık',
      type: 'text',
      admin: { description: 'Ürünler panelde Kurumsal → Ürünler altından yönetilir.' },
    },
    { name: 'text', label: 'Açıklama', type: 'text' },
    {
      type: 'collapsible',
      label: 'Kurumsal Sipariş Sekmesi',
      fields: [
        { name: 'corporate_title', label: 'Form Başlığı', type: 'text' },
        { name: 'corporate_text', label: 'Form Açıklaması', type: 'textarea' },
        formField({ name: 'corporate_form_id', label: 'Kurumsal Sipariş Formu' }),
      ],
    },
  ],
}
