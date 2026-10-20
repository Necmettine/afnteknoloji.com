import { Highlight } from '@/components/ui/Highlight'
import { Media } from '@/components/ui/Media'

import type { BlockProps } from '../types'
import { Nl2br, filled, reveal } from '../general/shared'

/** Port of components/page-blocks/franchising/concept-slider.blade.php: the photo slider (.swiperOriginImage / Text / Thumb in interaction.js). */
export function ConceptSlider({ block, ctx }: BlockProps<'franchisingConceptSlider'>) {
  const slides = (block.slides ?? []).filter((slide) => Boolean(slide.image))
  if (!slides.length) return null
  const { t } = ctx

  return (
    <section className="relative lg:min-h-700 lg:max-h-1080 lg:h-[98svh] bg-secondary p-from-12 p-to-20 max-md:p-0">
      <div className="container h-full max-sm:px-20 relative">
        <div className="absolute-full">
          <div className="swiperOriginImage h-full overflow-clip rounded-[25px] max-lg:rounded-[20px] max-md:rounded-none before:absolute-full before:z-20 before:rounded-[25px] max-lg:before:rounded-[20px] max-md:before:rounded-none max-md:before:bg-black/55 md:before:[background:linear-gradient(323deg,rgba(0,0,0,0.00)_36.24%,rgba(0,0,0,0.80)_78.8%)]">
            <div className="swiper-wrapper">
              {slides.map((slide, i) => (
                <div key={slide.id ?? i} className="swiper-slide">
                  <div className="image size-full">
                    <Media media={slide.image} alt="" className="full-cover" loading="lazy" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div {...reveal} className="wrapper h-full relative z-20 py-from-20 py-to-60 max-md:py-100 max-sm:py-80 flex flex-col justify-around px-30 max-md:px-0 gap-from-15 gap-to-30">
          <div className="swiperOriginText overflow-clip pb-from-15 pb-to-30">
            <div className="swiper-wrapper">
              {slides.map((slide, i) => (
                <div key={slide.id ?? i} className="swiper-slide group">
                  <div className="item flex flex-col items-start max-md:items-center max-md:text-center md:max-w-565 gap-from-12 gap-to-22 opacity-0 translate-y-10 group-slide-active:translate-y-0 group-slide-active:opacity-100 group-slide-active:delay-500 duration-500 max-md:max-w-full">
                    {filled(slide.title) && (
                      // **text** is the orange part.
                      <h2 className="text-from-24 text-to-52 text-white [&_strong]:text-primary font-secondary italic tracking-[-2px] max-lg:tracking-[-1px] max-md:tracking-[-0.5px] [&_strong]:font-normal leading-[1.2]">
                        <Highlight text={slide.title} render={(part) => <strong>{part}</strong>} />
                      </h2>
                    )}
                    {filled(slide.text) && (
                      <div className="text-from-16 text-to-20 text-white/70">
                        <Nl2br text={slide.text} />
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div>
            <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,5fr)_minmax(0,1fr)] gap-from-20 gap-to-50 max-w-715 mx-auto items-center">
              <div data-intensity="0.2" className="logo-hover flex items-center justify-end">
                <div
                  className="swiperOriginImage-prev size-from-45 size-to-60 cursor-pointer rounded-full backdrop-blur-[35px] bg-[#904F31] md:hover:bg-primary duration-500 flex-center [&.disabled]:opacity-30 [&.disabled]:pointer-events-none"
                  role="button"
                  aria-label={t('Önceki')}
                >
                  <i className="icon-arrow-right-2 text-from-16 text-to-18 flex-center text-white rotate-180"></i>
                </div>
              </div>
              <div className="bg-black rounded-[15px] p-12">
                <div className="swiperOriginThumb overflow-clip">
                  <div className="swiper-wrapper">
                    {slides.map((slide, i) => (
                      <div key={slide.id ?? i} className="swiper-slide group/slide">
                        <div className="relative pb-10 before:absolute cursor-pointer before:bottom-0 before:left-0 before:w-full before:h-4 before:bg-secondary md:hover:before:bg-secondary md:hover:before:opacity-100 before:opacity-0 group-[&.swiper-slide-thumb-active]/slide:before:opacity-100 before:duration-500 before:rounded-t-full">
                          <div className="image w-full h-60 relative">
                            <Media media={slide.image} alt="" className="full-cover rounded-lg" width="80" height="60" loading="lazy" />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div data-intensity="0.2" className="logo-hover">
                <div
                  className="swiperOriginImage-next size-from-45 size-to-60 cursor-pointer rounded-full backdrop-blur-[35px] bg-[#904F31] md:hover:bg-primary duration-500 flex-center [&.disabled]:opacity-30 [&.disabled]:pointer-events-none"
                  role="button"
                  aria-label={t('Sonraki')}
                >
                  <i className="icon-arrow-right-2 text-from-16 text-to-18 flex-center text-white"></i>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
