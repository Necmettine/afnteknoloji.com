import { Media, mediaUrl } from '@/components/ui/Media'

import { ArrowButton } from '../home/ArrowButton'
import type { BlockProps } from '../types'

/** Port of page-blocks/about-us/history.blade.php: the timeline (years strip driving the milestones slider). */
export function AboutUsHistory({ block, ctx }: BlockProps<'aboutUsHistory'>) {
  const { t } = ctx
  const items = (block.items ?? []).filter((item) => item?.year)
  if (!items.length) return null

  return (
    <section className="relative py-from-30 py-to-80 overflow-hidden isolate bg-secondary">
      <div className="container max-sm:px-20">
        {block.title ? (
          <h2 className="text-from-18 text-to-26 text-black font-secondary italic tracking-[-1px] max-md:tracking-[-0.5px] pb-15 max-md:flex-center max-md:text-center">{block.title}</h2>
        ) : null}
        <div className="wrapper">
          <div className="flex flex-col gap-from-30 gap-to-100">
            <div className="historySwiperImage relative">
              <div className="absolute bottom-0 left-0 w-screen h-1 bg-[#E4E4E3] -z-1 pointer-events-none"></div>
              <div className="swiper-wrapper">
                {items.map((item, i) => (
                  <div key={item.id ?? i} className="swiper-slide group">
                    <div className="flex pb-50 border-0 border-b-3 relative border-solid w-fit border-[#E4E4E3]/0 group-[&.swiper-slide-thumb-active]:border-primary before:absolute before:-bottom-9 before:left-1/2 before:-translate-x-1/2 before:size-20 before:z-10 before:bg-[#E4E4E3] group-[&.swiper-slide-thumb-active]:before:bg-primary before:duration-450 before:p-10 before:rounded-full after:absolute after:bottom-[-19px] after:left-1/2 after:-translate-x-1/2 after:size-40 after:bg-white after:border-2 after:border-solid after:border-primary/0 group-[&.swiper-slide-thumb-active]:after:border-primary after:duration-450 after:rounded-full items-center cursor-pointer text-from-30 text-to-120 font-bold text-black/10 group-[&.swiper-slide-thumb-active]:text-primary duration-700 leading-[1.2] justify-start tracking-[-4px] max-xl:tracking-[-3px] max-lg:tracking-[-1.5px] max-md:tracking-[-0.5px]">
                      {item.year}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="historyText overflow-hidden isolate">
                <div className="swiper-wrapper">
                  {items.map((item, i) => {
                    const videoUrl = mediaUrl(item.video)
                    return (
                      <div key={item.id ?? i} className="swiper-slide group">
                        <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] max-md:grid-cols-2 opacity-0 translate-y-10 group-slide-active:opacity-100 group-slide-active:translate-y-0 group-slide-active:delay-500 duration-500 max-md:items-center max-sm:grid-cols-1 items-center gap-from-20 gap-to-150 mx-auto">
                          <div className="text-desc max-sm:order-2 max-sm:flex-center max-sm:flex-col">
                            {item.label ? (
                              <div className="inline-flex items-center justify-center text-from-14 text-to-16 max-lg:text-[13px] leading-none text-black/50 font-medium bg-white rounded-full py-10 px-20 max-lg:py-7 max-lg:px-14 mb-from-15 mb-to-30 w-fit">
                                {item.label}
                              </div>
                            ) : null}
                            <div className="flex flex-col items-start gap-from-15 gap-to-30 max-sm:items-center max-sm:text-center">
                              {item.title ? <h3 className="text-from-20 text-to-48 text-black font-secondary italic leading-[1.2]">{item.title}</h3> : null}
                              {item.description ? <div className="text-from-16 text-to-20 text-black/65">{item.description}</div> : null}
                            </div>
                          </div>
                          <div className="image-desc max-sm:order-1 relative">
                            {videoUrl ? (
                              <a href={videoUrl} data-fancybox="video" aria-label={t('Videoyu izle')} className="absolute-center z-10">
                                <i
                                  className="icon-play flex-center text-white text-from-20 text-to-35 size-from-60 size-to-95 rounded-full bg-white/10 md:hover:bg-primary duration-500 backdrop-blur-md"
                                  aria-hidden="true"
                                ></i>
                              </a>
                            ) : null}
                            <div className="image w-full h-from-350 h-to-500 max-md:h-auto max-md:aspect-10/6 py-10">
                              <Media
                                media={item.image}
                                fallbackMedia={ctx.settings.general?.defaultImage}
                                alt={item.title ?? undefined}
                                className="full-cover rounded-2xl"
                                width="838"
                                height="502"
                                loading="lazy"
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
              <div className="flex items-center gap-from-15 gap-to-20 max-md:relative z-20 max-md:py-20 max-md:justify-center md:-mt-60">
                {(['prev', 'next'] as const).map((direction) => (
                  <ArrowButton
                    key={direction}
                    className={`historyImage-${direction}`}
                    label={direction === 'prev' ? t('Önceki') : t('Sonraki')}
                    rotation={direction === 'prev' ? 'rotate-90' : '-rotate-90'}
                    ring="border-primary/30"
                    outerClassName="outer stroke-primary duration-500 md:group-hover/button:[stroke-dashoffset:0]!"
                    iconColor="text-primary"
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
