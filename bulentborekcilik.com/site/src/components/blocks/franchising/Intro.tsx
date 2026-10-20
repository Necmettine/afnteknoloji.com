import { Media } from '@/components/ui/Media'
import { richTextHtml } from '@/components/ui/RichText'

import type { BlockProps } from '../types'
import { reveal } from '../general/shared'

/** Port of components/page-blocks/franchising/intro.blade.php (franchising.html's franch-section). */
export function Intro({ block }: BlockProps<'franchisingIntro'>) {
  const content = richTextHtml(block.content)

  return (
    <section className="franch-section relative py-from-30 py-to-60 bg-secondary">
      <div className="container max-w-1440 max-sm:px-20">
        <div {...reveal} className="wrapper grid grid-cols-2 items-start gap-from-20 gap-to-100 max-md:grid-cols-1">
          <div className="sticky sticky-item">
            {block.pinned_image ? (
              <div className="absolute top-0 right-[-12%] pr-30 max-lg:hidden">
                <div className="absolute top-[-10%] right-30 z-5 size-from-30 size-to-40">
                  <img className="full-contain" width="40" height="40" src="/assets/image/pastry/pin.webp" alt="" />
                </div>
                <div className="bg-white p-12 -rotate-6 [box-shadow:0_172px_48px_0_rgba(0,0,0,0.00),0_110px_44px_0_rgba(0,0,0,0.01),0_62px_37px_0_rgba(0,0,0,0.05),0_27px_27px_0_rgba(0,0,0,0.09),0_7px_15px_0_rgba(0,0,0,0.10)]">
                  <div className="image w-full max-w-250 h-180">
                    <Media media={block.pinned_image} alt="" className="full-cover" loading="lazy" />
                  </div>
                </div>
              </div>
            ) : null}
            {block.image ? (
              <div className="image w-full h-from-350 h-to-580 max-md:h-auto max-md:aspect-10/6">
                <Media media={block.image} alt="" className="full-cover rounded-[10px]" width="718" height="580" loading="lazy" />
              </div>
            ) : null}
          </div>
          <div>
            {content && (
              <div
                className="prose [&_h2_strong]:text-primary [&_h2_strong]:font-normal [&_h2]:font-secondary max-md:text-center"
                dangerouslySetInnerHTML={{ __html: content }}
              />
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
