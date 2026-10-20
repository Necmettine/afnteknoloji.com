import type { GroupField } from 'payload'

type ButtonOptions = {
  name?: string
  label?: string
  description?: string
}

/**
 * The Filament `Button` component (app/Filament/Forms/Components/Button.php).
 *
 * Stored shape, kept 1:1 so page data copies over unchanged:
 *   { enabled: boolean, target: '_self' | '_blank', text: string | null, action: string | null }
 *
 * `action` is the href. Several blocks treat an empty action as "use the default page"
 * (see MIGRATION-NOTES.md), so it is not required.
 */
export const buttonField = ({ name = 'button', label = 'Buton', description }: ButtonOptions = {}): GroupField => ({
  name,
  label,
  type: 'group',
  admin: description ? { description } : undefined,
  fields: [
    {
      type: 'row',
      fields: [
        {
          name: 'enabled',
          label: 'Etkinleştir',
          type: 'checkbox',
          defaultValue: true,
          admin: { width: '25%', style: { alignSelf: 'flex-end' } },
        },
        {
          name: 'target',
          label: 'Hedef',
          type: 'select',
          required: true,
          defaultValue: '_self',
          options: [
            { label: 'Aynı Sekmede Aç', value: '_self' },
            { label: 'Yeni Sekmede Aç', value: '_blank' },
          ],
          admin: { width: '25%' },
        },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'text', label: 'Metin', type: 'text', admin: { width: '50%' } },
        { name: 'action', label: 'Aksiyon', type: 'text', defaultValue: '#', admin: { width: '50%' } },
      ],
    },
  ],
})
