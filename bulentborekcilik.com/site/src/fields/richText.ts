import {
  BoldFeature,
  FixedToolbarFeature,
  InlineToolbarFeature,
  ItalicFeature,
  ParagraphFeature,
  lexicalEditor,
} from '@payloadcms/richtext-lexical'

/**
 * Filament `RichEditor::toolbarButtons(['bold', 'italic'])`: paragraphs with bold and italic only.
 * Full rich text (TinyEditor) uses the config's default lexical editor instead.
 */
export const boldItalicEditor = lexicalEditor({
  features: () => [ParagraphFeature(), BoldFeature(), ItalicFeature(), FixedToolbarFeature(), InlineToolbarFeature()],
})
