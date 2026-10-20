import type { Page } from '@/payload-types'

import { registry } from './registry'
import type { BlockContext } from './types'

/** x-page-blocks.builder: renders the page's blocks in order. */
export function BlockRenderer({ blocks, ctx }: { blocks: Page['layout']; ctx: Omit<BlockContext, 'index'> }) {
  return (
    <>
      {(blocks ?? []).map((block, index) => {
        const Component = registry[block.blockType]
        if (!Component) {
          return process.env.NODE_ENV === 'production' ? null : (
            <div key={block.id ?? index} style={{ padding: 20, border: '2px dashed red' }}>
              Eksik blok: {block.blockType}
            </div>
          )
        }
        return <Component key={block.id ?? index} block={block} ctx={{ ...ctx, index }} />
      })}
    </>
  )
}
