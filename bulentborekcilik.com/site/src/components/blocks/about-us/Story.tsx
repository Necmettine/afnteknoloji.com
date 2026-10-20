import { Media, mediaUrl } from '@/components/ui/Media'
import { richTextHtml } from '@/components/ui/RichText'

import type { BlockProps } from '../types'
import { ABOUT_STORY_LINE } from './markup'

/** Port of page-blocks/about-us/story.blade.php (with its story-line partial). */
export function AboutUsStory({ block, ctx }: BlockProps<'aboutUsStory'>) {
  const videoUrl = mediaUrl(block.video)
  const content = richTextHtml(block.content)

  return (
    <section className="relative py-from-30 py-to-100 bg-secondary max-md:pt-20 overflow-clip max-w-1920 mx-auto">
      {/* The ribbon stays behind the wording; with no film it fades back to keep the text readable. */}
      <div className={videoUrl ? 'pointer-events-none' : 'pointer-events-none opacity-25'} aria-hidden="true" dangerouslySetInnerHTML={{ __html: ABOUT_STORY_LINE }} />
      <div className="container max-w-1500 max-sm:px-20 relative z-10">
        <div className="wrapper grid grid-cols-[1fr_2fr] items-start justify-between gap-from-15 gap-to-30 max-md:grid-cols-1">
          <div className="sticky sticky-item">
            {block.title ? (
              <h2 className="split md:opacity-0 text-from-30 text-to-64 max-md:text-center text-[#1E1E1E] leading-[1.18] font-secondary italic tracking-[-1.2px] max-lg:tracking-[-1px] max-md:tracking-[-0.5px]">
                {block.title}
              </h2>
            ) : null}
          </div>
          <div className="flex flex-col items-start w-full gap-from-15 gap-to-50">
            {videoUrl ? (
              <div className="relative w-full">
                <div className="relative">
                  <a href={videoUrl} data-fancybox="videos" aria-label={ctx.t('Videoyu izle')} className="absolute-center">
                    <i
                      className="icon-play flex-center text-white text-from-20 text-to-35 size-from-60 size-to-95 rounded-full bg-white/10 md:hover:bg-primary duration-500 backdrop-blur-md"
                      aria-hidden="true"
                    ></i>
                  </a>
                  <div className="image w-full h-300 max-md:h-auto max-md:aspect-10/6">
                    <Media media={block.video} alt="" className="full-cover rounded-[20px] max-md:rounded-[15px]" width="896" height="300" />
                  </div>
                </div>
              </div>
            ) : null}
            {content ? (
              <div className="prose-about [&_h1,h2,h3,h4,h5,h6]:font-secondary max-md:text-center" dangerouslySetInnerHTML={{ __html: content }} />
            ) : null}
          </div>
        </div>
      </div>
    </section>
  )
}
