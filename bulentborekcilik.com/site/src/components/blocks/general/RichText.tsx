import { richTextHtml } from '@/components/ui/RichText'

import type { BlockProps } from '../types'

/** Port of components/page-blocks/general/rich-text.blade.php: the policy pages' body under the page hero. */
export function RichTextBlock({ block }: BlockProps<'generalRichText'>) {
  return (
    <section className="kvkk py-from-30 py-to-80 relative">
      <div className="container max-sm:px-20">
        <div className="wrapper">
          <div className="prose prose-legal [--prose-color:var(--color-black)]" dangerouslySetInnerHTML={{ __html: richTextHtml(block.content) }} />
        </div>
      </div>
    </section>
  )
}
