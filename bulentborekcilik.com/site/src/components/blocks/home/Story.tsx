import { buttonHref, buttonVisible } from '@/components/ui/Button'
import { Media } from '@/components/ui/Media'

import type { BlockProps } from '../types'
import { LegacyScript } from './LegacyScript'
import { STORY_LINE_CLASS, STORY_LINE_INNER } from './markup'
import { STORY_SCRIPT } from './scripts'

/** Port of page-blocks/home/story.blade.php (hero-modul-4) with its story-line partial and story-script. */
export function HomeStory({ block, ctx }: BlockProps<'homeStory'>) {
  const slides = (block.slides ?? []).filter(Boolean)
  const button = block.button
  const buttonUrl = buttonHref(button)
  const showButton = buttonVisible(button)
  const target = button?.target ?? '_self'

  return (
    <section className="svg-animation relative transform-cpu will-change-transform bg-secondary py-from-30 py-to-80 overflow-clip max-w-1920 mx-auto">
      <div className={STORY_LINE_CLASS} dangerouslySetInnerHTML={{ __html: STORY_LINE_INNER }} />
      <div className="container max-sm:px-20">
        {block.title ? (
          <div className="wrapper flex-center pb-40">
            <h2 className="split md:opacity-0 text-from-35 text-to-110 text-[#2C2829] md:max-w-1100 leading-[1.18] text-center font-secondary italic tracking-[-5px] max-2xl:tracking-[-3px] max-xl:tracking-[-2px] max-lg:tracking-[-1px] max-md:tracking-[-0.5px] max-md:text-start pb-15">
              {block.title}
            </h2>
          </div>
        ) : null}

        <div className="wrapper grid grid-cols-[minmax(0,1fr)_minmax(0,2fr)] max-w-1400 mx-auto pt-from-15 pt-to-30 gap-from-12 gap-to-24 max-md:grid-cols-1 lg:translate-y-[-15%]">
          <div className="max-md:order-2 max-md:grid max-md:grid-cols-1 lg:pt-[20%]">
            <div className="swiperStory-pagination max-md:justify-center max-md:items-center flex flex-col max-md:flex-row items-start gap-10 [&_span]:block [&_span]:w-40 [&_span]:h-3 max-md:order-3 [&_span]:bg-[#9ca3af] [&_span]:rounded-xs [&_span]:cursor-pointer [&_span]:opacity-100 [&_span]:duration-500"></div>
            <div className="swiperStoryTitle pt-from-20 pt-to-60 max-md:pb-20 max-md:pt-0 max-md:order-1">
              <div className="swiper-wrapper">
                {slides.map((slide, i) => (
                  <div key={slide.id ?? i} className="swiper-slide group">
                    <div className="item flex flex-col items-start min-[1024px]:max-w-450 max-md:items-center max-md:text-center gap-from-16 gap-to-24 opacity-0 group-slide-active:opacity-100 translate-y-10 group-slide-active:translate-y-0 group-slide-active:delay-500 duration-500">
                      {slide.title ? <h3 className="text-from-18 text-to-26 text-black font-semibold tracking-[-0.5px]">{slide.title}</h3> : null}
                      {slide.text ? <div className="text-from-16 text-to-20 text-black">{slide.text}</div> : null}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            {showButton ? (
              <div className="max-md:flex-center">
                <a
                  href={buttonUrl}
                  target={target}
                  className="group p-3 font-bold mb-20 uppercase border border-white md:hidden max-md:order-2 relative before:absolute-center before:size-full before:scale-0 before:bg-primary md:hover:before:scale-100 before:duration-500 before:rounded-full w-fit h-50 max-md:px-15 rounded-full bg-white flex-center logo-hover"
                >
                  <span className="relative text-from-14 text-to-16 z-2 text-primary md:group-hover:text-white duration-500">{button.text}</span>
                </a>
              </div>
            ) : null}
          </div>
          <div className="gap-from-15 gap-to-30 max-md:grid-cols-1 max-md:order-1 relative z-20">
            {showButton ? (
              <div className="flex absolute z-30 bottom-[15%] left-[5%] -translate-x-1/2 max-md:order-2 max-md:justify-start max-md:items-start max-md:hidden">
                <a
                  href={buttonUrl}
                  target={target}
                  className="relative logo-hover flex-center cursor-pointer group/button size-from-120 size-to-160 shrink-0 bg-white z-10 rounded-full max-md:px-20 overflow-hidden isolate gap-from-12 gap-to-24"
                >
                  <div className="flex-center gap-from-14 gap-to-26 rounded-full transform transition-all duration-500 ease-gsap-power2-in-out md:group-hover/button:-translate-y-full">
                    <span className="text-from-14 text-to-16 text-primary font-bold md:group-hover/button:-translate-y-full delay-200 duration-500">{button.text}</span>
                  </div>
                  <div
                    className="absolute inset-0 flex-center gap-from-14 gap-to-26 rounded-full transform bg-primary translate-y-[120%] max-md:hidden transition-all md:group-hover/button:ease-gsap-power2-in-out duration-500 group-hover/button:translate-y-0"
                    aria-hidden="true"
                  >
                    <span className="text-from-14 text-to-16 text-white font-bold translate-y-[120%] md:group-hover/button:translate-y-0 delay-200 duration-500">{button.text}</span>
                  </div>
                </a>
              </div>
            ) : null}
            <div className="swiperStoryDesc relative z-20 max-md:order-1">
              <div className="swiper-wrapper">
                {slides.map((slide, i) => (
                  <div key={slide.id ?? i} className="swiper-slide group">
                    <div className="item p-10 opacity-0 group-slide-active:opacity-100 translate-y-10 group-slide-active:translate-y-0 group-slide-active:delay-750 duration-500 max-md:grid-cols-1 max-md:px-0">
                      <div className="image w-full h-from-350 h-to-500 max-md:h-auto max-md:aspect-10/6">
                        <Media
                          media={slide.image}
                          fallbackMedia={ctx.settings.general?.defaultImage}
                          alt={slide.title ?? undefined}
                          className="full-cover rounded-[15px]"
                          width="490"
                          height="600"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <LegacyScript code={STORY_SCRIPT} />
    </section>
  )
}
