import type { Block } from 'payload'

import { formField } from '../../fields/form'
import { mediaField } from '../../fields/media'

/**
 * career.positions — the open positions and the application form in one block: a position card
 * fills the form's position select, which only lists these positions.
 */
export const CareerPositions: Block = {
  slug: 'careerPositions',
  interfaceName: 'CareerPositionsBlock',
  labels: {
    singular: 'Kariyer - Açık Pozisyonlar ve Başvuru Formu',
    plural: 'Kariyer - Açık Pozisyonlar ve Başvuru Formu',
  },
  fields: [
    { name: 'title', label: 'Başlık', type: 'text' },
    { name: 'text', label: 'Açıklama', type: 'textarea' },
    {
      name: 'positions',
      label: 'Pozisyonlar',
      type: 'array',
      admin: {
        initCollapsed: true,
        description: 'Başlıklar başvuru formundaki "Başvurulan Pozisyon" seçeneklerini oluşturur.',
      },
      // Filament: the title is ->distinct() across the rows.
      validate: (rows: unknown) => {
        if (!Array.isArray(rows)) return true
        const titles = rows
          .map((row) => String((row as { title?: unknown } | null)?.title ?? '').trim())
          .filter((title) => title !== '')
        return new Set(titles).size === titles.length ? true : 'Pozisyon başlıkları birbirinden farklı olmalı.'
      },
      fields: [
        { name: 'title', label: 'Pozisyon', type: 'text', required: true },
        { name: 'description', label: 'Açıklama', type: 'textarea' },
      ],
    },
    {
      type: 'collapsible',
      label: 'Başvuru Formu',
      fields: [
        formField(),
        { name: 'form_title', label: 'Başlık', type: 'text' },
        {
          name: 'form_text',
          label: 'Açıklama',
          type: 'textarea',
          admin: { description: 'Başvurular panelde Formlar altında listelenir.' },
        },
        mediaField({ name: 'image', label: 'Görsel', accept: ['image'] }),
      ],
    },
  ],
}
