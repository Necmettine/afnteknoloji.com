import type { Locale, T } from '@/lib/i18n'
import type { Page, Setting } from '@/payload-types'

/** What every block component receives besides its own data. */
export type BlockContext = {
  locale: Locale
  t: T
  page: Page
  settings: Setting
  /** Position in the page, for blocks that render differently first (e.g. eager images). */
  index: number
}

type LayoutBlock = NonNullable<Page['layout']>[number]
export type BlockOf<S extends LayoutBlock['blockType']> = Extract<LayoutBlock, { blockType: S }>

export type BlockProps<S extends LayoutBlock['blockType']> = { block: BlockOf<S>; ctx: BlockContext }
