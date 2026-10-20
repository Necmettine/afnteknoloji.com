import type { BlockContext } from '../types'
import { localePath } from '@/lib/i18n'
import { slugUrl } from '@/lib/payload'

import { filled } from './util'

export { Nl2br, filled, pad2, reveal } from './util'

export type Crumb = { title: string; url: string }

/** PageHeroBlock::renderData(): the title (block's or the page's) and the Anasayfa → page trail. */
export function pageHeroData(blockTitle: string | null | undefined, ctx: BlockContext): { title: string | null; trail: Crumb[] } {
  const title = filled(blockTitle) ? (blockTitle as string) : ctx.page?.title || null
  const trail: Crumb[] = [{ title: ctx.t('Anasayfa'), url: localePath(ctx.locale, '') }]
  if (filled(title)) trail.push({ title: title as string, url: ctx.page ? slugUrl(ctx.locale, ctx.page.slug) : 'javascript:void(0);' })
  return { title, trail }
}
