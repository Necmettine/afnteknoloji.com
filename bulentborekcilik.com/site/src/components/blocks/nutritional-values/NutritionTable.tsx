import { richTextHtml } from '@/components/ui/RichText'

import { REVEAL_BOTTOM } from '../home/attrs'
import type { BlockProps } from '../types'

/** The editor saves an emptied field as an empty paragraph: judge a cell by its text, not its markup. */
const hasText = (html: string) =>
  html
    .replace(/<[^>]*>/g, '')
    .replace(/&nbsp;|&#160;/g, ' ')
    .replace(/[\s ]+/g, '') !== ''

/**
 * A cell: the rich text as HTML, printed raw as the view did (its nl2br breaks are <br> nodes in Lexical).
 * The old view printed the stored string untouched, and the stored shapes differed per locale: `tr`
 * cells were RichEditor HTML (`<p>…</p>`), `en` cells plain text. The migration had to wrap the plain
 * text in a paragraph for Lexical, so in English a lone paragraph is unwrapped again to keep the
 * live markup (text straight in the cell). Several paragraphs, or any other markup, stay as they are.
 */
const LONE_PARAGRAPH = /^<p(?:\s[^>]*)?>((?:(?!<\/?p[\s>])[\s\S])*)<\/p>$/
const cell = (value: unknown, unwrapParagraph: boolean) => {
  const html = richTextHtml(value)
  return unwrapParagraph ? html.replace(LONE_PARAGRAPH, '$1') : html
}

/**
 * Port of page-blocks/nutritional-values/nutrition-table.blade.php: one table per product; a row
 * with a value is a label/value pair, one without spans the table, heading rows are captions.
 */
export function NutritionalValuesNutritionTable({ block, ctx }: BlockProps<'nutritionalValuesNutritionTable'>) {
  const unwrap = ctx.locale === 'en'
  const products = (block.products ?? []).filter((product) => product?.title)
  if (!products.length) return null

  return (
    <section className="nutritional-section relative py-from-17 py-to-35 bg-[#f5f0ead8]">
      <div className="container max-w-1300 max-sm:px-20">
        <div className="wrapper flex flex-col gap-from-30 gap-to-80 pb-from-20 pb-to-60">
          {products.map((product, i) => {
            const rows = (product.rows ?? [])
              .map((row) => ({ label: cell(row.label, unwrap), value: cell(row.value, unwrap), isHeading: Boolean(row.is_heading), id: row.id }))
              .filter((row) => hasText(row.label))
            return (
              <article key={product.id ?? i} data-animate="toggle once threshold:0.1" {...REVEAL_BOTTOM} className="flex flex-col gap-from-15 gap-to-30">
                <h2 className="text-center text-from-24 text-to-64 text-black font-secondary italic leading-[1.1] tracking-[-2px] max-lg:tracking-[-1px] max-md:tracking-[-0.5px]">
                  {product.title}
                </h2>
                {rows.length ? (
                  <div className="flex flex-col gap-4">
                    {rows.map((row, j) => {
                      const hasValue = hasText(row.value)
                      if (row.isHeading) {
                        return (
                          <div
                            key={row.id ?? j}
                            className={`grid gap-4 pt-from-10 pt-to-20 text-center text-from-14 text-to-16 font-semibold text-black${hasValue ? ' grid-cols-2' : ''}`}
                          >
                            <div dangerouslySetInnerHTML={{ __html: row.label }} />
                            {hasValue ? <div dangerouslySetInnerHTML={{ __html: row.value }} /> : null}
                          </div>
                        )
                      }
                      if (hasValue) {
                        return (
                          <div key={row.id ?? j} className="grid grid-cols-2 gap-4">
                            <div
                              className="flex-center text-center rounded-sm border border-[#DFD6CE] bg-[#F3EEE8] px-from-12 px-to-24 py-from-12 py-to-20 text-from-14 text-to-16 font-semibold text-black"
                              dangerouslySetInnerHTML={{ __html: row.label }}
                            />
                            <div
                              className="flex items-center rounded-sm bg-[#FCFBFB] px-from-12 px-to-24 py-from-12 py-to-20 text-from-14 text-to-16 text-black"
                              dangerouslySetInnerHTML={{ __html: row.value }}
                            />
                          </div>
                        )
                      }
                      return (
                        <div
                          key={row.id ?? j}
                          className="rounded-sm border border-[#DFD6CE] bg-[#F3EEE8] px-from-15 px-to-30 py-from-15 py-to-25 text-center text-from-14 text-to-16 font-medium leading-[1.6] text-black"
                          dangerouslySetInnerHTML={{ __html: row.label }}
                        />
                      )
                    })}
                  </div>
                ) : null}
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
