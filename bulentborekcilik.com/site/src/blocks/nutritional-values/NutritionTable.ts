import type { Block } from 'payload'

import { boldItalicEditor } from '../../fields/richText'

/**
 * nutritional-values.nutrition-table — one table per product. A row with a value is a
 * label/value pair; a row without one spans the table (ingredients, allergens). Heading rows are
 * the captions above them.
 */
export const NutritionalValuesNutritionTable: Block = {
  slug: 'nutritionalValuesNutritionTable',
  dbName: 'nutrition',
  interfaceName: 'NutritionalValuesNutritionTableBlock',
  labels: { singular: 'Besin Değerleri - Ürün Tabloları', plural: 'Besin Değerleri - Ürün Tabloları' },
  fields: [
    {
      name: 'products',
      label: 'Ürünler',
      type: 'array',
      admin: { initCollapsed: true },
      fields: [
        { name: 'title', label: 'Ürün Adı', type: 'text', required: true },
        {
          name: 'rows',
          label: 'Satırlar',
          type: 'array',
          // The default name, _pages_v_blocks_nutritional_values_nutrition_table_products_rows,
          // is 64 characters: one over Postgres's identifier limit.
          dbName: 'pages_nutrition_rows',
          admin: {
            initCollapsed: true,
            description:
              'Değer boş bırakılırsa satır tek hücre olarak tam genişlikte gösterilir (içindekiler, alerjen bilgisi gibi).',
          },
          fields: [
            {
              name: 'is_heading',
              label: 'Başlık satırı',
              type: 'checkbox',
              defaultValue: false,
              admin: { description: '"İçindekiler", "Enerji ve Besin Öğeleri" gibi tablo başlıkları.' },
            },
            { name: 'label', label: 'Etiket / Metin', type: 'richText', required: true, editor: boldItalicEditor },
            { name: 'value', label: 'Değer', type: 'richText', editor: boldItalicEditor },
          ],
        },
      ],
    },
  ],
}
