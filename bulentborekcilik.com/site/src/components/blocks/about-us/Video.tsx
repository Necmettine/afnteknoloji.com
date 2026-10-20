import { Media } from '@/components/ui/Media'

import { REVEAL_BOTTOM } from '../home/attrs'
import type { BlockProps } from '../types'

/** Port of page-blocks/about-us/video.blade.php: the video under the hero. */
export function AboutUsVideo({ block, ctx }: BlockProps<'aboutUsVideo'>) {
  return (
    <section className="blog-section relative z-10 bg-secondary before:absolute before:top-0 before:left-0 before:-z-1 before:w-full before:h-1/2 before:bg-[#1E1E1E]">
      <div className="container max-sm:px-20">
        <div data-animate="toggle once threshold:0.1" {...REVEAL_BOTTOM} className="wrapper">
          <div className="video w-full h-from-350 h-to-770 overflow-clip max-md:h-auto max-md:aspect-10/6">
            <Media
              media={block.video}
              fallbackMedia={ctx.settings.general?.defaultImage}
              alt=""
              className="full-cover rounded-[30px] max-lg:rounded-[20px] max-md:rounded-[15px]"
              width="1570"
              height="770"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
