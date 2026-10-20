import type { Block } from 'payload'

/** general.faq — "Sıkça Sorulan Sorular": a heading and an accordion. */
export const GeneralFaq: Block = {
  slug: 'generalFaq',
  interfaceName: 'GeneralFaqBlock',
  labels: { singular: 'Genel - Sıkça Sorulan Sorular', plural: 'Genel - Sıkça Sorulan Sorular' },
  fields: [
    {
      name: 'title',
      label: 'Başlık',
      type: 'text',
      admin: { description: 'Turuncu kısmı ** ile sarın: Sıkça **Sorulan** Sorular' },
    },
    { name: 'text', label: 'Açıklama', type: 'textarea' },
    {
      name: 'items',
      label: 'Sorular',
      type: 'array',
      admin: { initCollapsed: true },
      fields: [
        { name: 'question', label: 'Soru', type: 'text', required: true },
        { name: 'answer', label: 'Cevap', type: 'textarea', required: true },
      ],
    },
  ],
}
