import type { Block } from 'payload'

/** general.rich-text — a single block of formatted text (legal pages etc.). */
export const GeneralRichText: Block = {
  slug: 'generalRichText',
  interfaceName: 'GeneralRichTextBlock',
  labels: { singular: 'Genel - Zengin Metin', plural: 'Genel - Zengin Metin' },
  fields: [
    // Filament: TinyEditor::make('content')->hiddenLabel()
    { name: 'content', label: false, type: 'richText' },
  ],
}
