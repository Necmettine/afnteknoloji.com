import { convertLexicalToHTML } from '@payloadcms/richtext-lexical/html'
import type { SerializedEditorState } from '@payloadcms/richtext-lexical/lexical'

/**
 * A table as TinyMCE stored it: bare tags, no inline borders, cell text not wrapped in <p>, no
 * pretty-print whitespace between cells.
 */
const cleanTable = (table: string) =>
  table
    .replace(/<(table|tbody|thead|tr|th|td)\s[^>]*>/g, '<$1>')
    .replace(/>\s+</g, '><')
    .replace(/<(th|td)><p>([\s\S]*?)<\/p><\/\1>/g, '<$1>$2</$1>')

/** The editor content as HTML, printed raw the way Blade's {!! !!} did. Wrap it in the block's own classes. */
export function richTextHtml(value: unknown): string {
  if (!value || typeof value !== 'object' || !('root' in value)) return ''
  // The converter tags lists and tables with its own classes (list-bullet, lexical-table…) and
  // wraps tables in a container; the old TinyMCE HTML had none of it, and the site's prose
  // styles target bare <ul>/<ol>/<table>.
  return convertLexicalToHTML({ data: value as SerializedEditorState, disableContainer: true })
    .replace(/ class="(list-(bullet|number|check)|lexical-table[^"]*)"/g, '')
    .replace(/<table[\s\S]*?<\/table>/g, cleanTable)
    .replace(/<div>\s*(<table>[\s\S]*?<\/table>)\s*<\/div>/g, '$1')
    // A line break is its own node in Lexical, so `<strong>a<br>b</strong>` comes back as two bold
    // runs around a bare <br>; join them again as the stored HTML had them (same rendering).
    .replace(/<\/(strong|em|u|s)><br \/><\1>/g, '<br />')
}

export function RichText({ value, className, as: Tag = 'div' }: { value: unknown; className?: string; as?: 'div' | 'span' }) {
  const html = richTextHtml(value)
  if (!html) return null
  return <Tag className={className} dangerouslySetInnerHTML={{ __html: html }} />
}
