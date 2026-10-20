import type { Page, ProductionFacilitiesFacilitiesBlock } from '@/payload-types'

import { FacilitiesPopups } from '../production-facilities/Facilities'
import type { BlockContext } from '../types'
import { HomeHeroPreloader } from './HeroSlider'

/**
 * What the blocks pushed to Blade's `before-main` stack, for the shell's `beforeMain` prop:
 * the home intro preloader (once, when the page has a hero slider) and each facilities block's
 * info popups. Use: `beforeMain={<BlocksBeforeMain blocks={page.layout} ctx={ctx} />}`.
 */
export function BlocksBeforeMain({ blocks, ctx }: { blocks: Page['layout']; ctx: Omit<BlockContext, 'index'> }) {
  const list = blocks ?? []
  return (
    <>
      {list.some((block) => block.blockType === 'homeHeroSlider') ? <HomeHeroPreloader /> : null}
      {list
        .filter((block): block is ProductionFacilitiesFacilitiesBlock => block.blockType === 'productionFacilitiesFacilities')
        .map((block, i) => (
          <FacilitiesPopups key={block.id ?? i} block={block} ctx={ctx} />
        ))}
    </>
  )
}
