import { attrs } from '@/components/ui-post/attrs'
import { Media, mediaUrl } from '@/components/ui/Media'

import type { BlockProps } from '../types'

/** Port of page-blocks/pastry-break/gallery.blade.php: the .projectCarousel Swiper (legacy interaction.js) with Fancybox. */
export function Gallery({ block, ctx }: BlockProps<'pastryBreakGallery'>) {
  const images = (block.images ?? []).filter(Boolean)
  if (images.length === 0) return null
  const { t } = ctx

  return (
    <section className="about-gallery-carousel relative overflow-clip bg-secondary py-from-20 py-to-60">
      <div className="absolute top-[-20%] h-300 3xl:h-400 3xl:top-[-25%] 4xl:top-[-40%] left-1/2 -translate-x-1/2 w-[calc(100%+20%)] z-10 pointer-events-none max-lg:hidden" aria-hidden="true">
        <img className="w-full h-auto" src="/assets/image/pastry/mask.svg" alt="" />
      </div>
      <div className="absolute bottom-[-20%] h-300 3xl:h-400 3xl:bottom-[-25%] 4xl:bottom-[-40%] left-1/2 -translate-x-1/2 w-[calc(100%+20%)] z-10 pointer-events-none max-lg:hidden" aria-hidden="true">
        <img className="w-full h-auto" src="/assets/image/pastry/mask.svg" alt="" />
      </div>
      <div data-animate="toggle once threshold:0.1" {...attrs({ reveal: 'bottom' })} className="wrapper">
        <div className="projectCarousel overflow-hidden">
          <div className="swiper-wrapper ease-linear!">
            {images.map((image, i) => (
              <div key={i} className="swiper-slide block!">
                <a href={mediaUrl(image) ?? undefined} data-fancybox="pastry-gallery" className="relative block group/i" aria-label={t('Tam Ekran')}>
                  <div className="flex h-580 max-xl:h-500 w-full max-lg:h-400 max-md:h-350 max-sm:h-250 overflow-clip">
                    <Media
                      media={image}
                      fallbackMedia={ctx.settings.general?.defaultImage}
                      alt=""
                      className="h-full w-full object-cover object-center max-lg:rounded-[20px] max-md:rounded-[15px] md:group-hover/i:scale-110 duration-500"
                      loading="lazy"
                    />
                  </div>
                  <span className="pointer-events-none absolute inset-0 z-2 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover/i:opacity-100 group-focus-visible/i:opacity-100" aria-hidden="true">
                    <span className="flex size-64 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-sm">
                      <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
                        <path d="M10 3H3v7M18 3h7v7M3 18v7h7M25 18v7h-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M9 9 3 3m16 6 6-6M9 19l-6 6m16-6 6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                      </svg>
                    </span>
                  </span>
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
