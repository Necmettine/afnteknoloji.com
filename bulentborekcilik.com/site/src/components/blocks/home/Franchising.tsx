import { buttonHref, buttonVisible } from '@/components/ui/Button'
import { Media } from '@/components/ui/Media'
import { pageUrlByPlaceholder } from '@/lib/payload'

import type { BlockProps } from '../types'

/** Port of page-blocks/home/franchising.blade.php (hero-modul-3). */
export async function HomeFranchising({ block, ctx }: BlockProps<'homeFranchising'>) {
  const { settings, locale } = ctx
  const button = block.button
  const buttonUrl = buttonHref(button, (await pageUrlByPlaceholder('franchising', locale)) || 'javascript:void(0);')
  const columns = [
    { images: block.column_1 ?? [], swiper: '', image: '' },
    { images: block.column_2 ?? [], swiper: 'md:scale-y-[-1]', image: 'md:scale-y-[-1]' },
    { images: block.column_3 ?? [], swiper: '', image: '' },
  ]

  return (
    <section className="relative py-from-20 py-to-60 max-w-1920 mx-auto max-md:pt-0">
      <div className="min-[1024px]:px-20">
        <div className="bg-[#1e1e1e] rounded-[20px] max-md:rounded-none">
          <div className="container max-sm:px-20">
            <div className="wrapper grid grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] items-center gap-from-15 gap-to-30 max-md:grid-cols-1">
              <div className="py-from-15 py-to-60 max-md:flex-center max-md:text-center max-md:flex-col max-md:py-30">
                {block.eyebrow ? (
                  <div className="flex items-center gap-12 pb-from-15 pb-to-30">
                    <span className="size-6 rounded-full bg-[#A5A5A5]"></span>
                    <span className="text-[13px] text-[#A5A5A5] font-bold uppercase">{block.eyebrow}</span>
                  </div>
                ) : null}
                <div className="flex flex-col items-start gap-from-15 gap-to-30 w-full max-md:items-center max-md:text-center">
                  <div className="relative">
                    <h2 className="text-from-24 text-to-52 z-10 text-white font-secondary leading-[1.15] italic tracking-[-2px] max-lg:tracking-[-1px] max-md:tracking-[-0.5px] [&_strong]:text-primary [&_strong]:font-normal md:max-w-500 relative">
                      {block.title_highlight ? <strong>{block.title_highlight}</strong> : null} {block.title}{' '}
                      {block.title_underline ? (
                        <span className="relative inline-block">
                          {block.title_underline}{' '}
                          <img
                            className="absolute left-1/2 top-[70%] -translate-x-1/2 w-[115%] -z-1 max-w-none pointer-events-none"
                            src="/assets/image/vector.svg"
                            alt=""
                            aria-hidden="true"
                            loading="lazy"
                          />
                        </span>
                      ) : null}
                    </h2>
                  </div>
                  {block.description ? <div className="split md:opacity-0 text-from-16 text-to-20 text-white/70">{block.description}</div> : null}
                  {buttonVisible(button) ? (
                    <a
                      href={buttonUrl}
                      target={button.target ?? '_self'}
                      className="relative flex-center cursor-pointer group/button h-50 bg-primary border-3 border-black/10 z-10 w-fit rounded-full max-md:px-20 overflow-hidden isolate gap-from-12 gap-to-24 max-md:w-fit"
                    >
                      <div className="flex-center gap-from-14 gap-to-26 rounded-full px-20 transform transition-all duration-350 ease-gsap-power2-in-out md:group-hover/button:-translate-y-full">
                        <span className="text-from-14 text-to-16 text-white font-bold md:group-hover/button:-translate-y-full delay-200 duration-200">{button.text}</span>
                      </div>
                      <div
                        className="absolute inset-0 flex-center gap-from-14 gap-to-26 rounded-full transform bg-white translate-y-[120%] max-md:hidden transition-all md:group-hover/button:ease-gsap-power2-in-out duration-350 group-hover/button:translate-y-0"
                        aria-hidden="true"
                      >
                        <span className="text-from-14 text-to-16 text-primary font-bold translate-y-[120%] md:group-hover/button:translate-y-0 delay-200 duration-200">{button.text}</span>
                      </div>
                    </a>
                  ) : null}
                </div>
              </div>
              <div className="grid grid-cols-3 max-md:grid-cols-1 gap-from-12 gap-to-20 max-md:hidden">
                {columns.map((column, i) => (
                  <div key={i} className={`swiperHomeOne overflow-hidden ${column.swiper} md:h-520 max-md:h-250 max-sm:h-200`}>
                    <div className="swiper-wrapper ease-linear!">
                      {column.images.map((image, j) => (
                        <div key={j} className="swiper-slide group">
                          <div className={`image h-full w-full ${column.image} md:opacity-30 max-md:opacity-50 md:group-hover:opacity-100 duration-500`}>
                            <Media
                              media={image}
                              fallbackMedia={settings.general?.defaultImage}
                              alt=""
                              className="full-cover rounded-[30px] max-lg:rounded-[20px] max-md:rounded-[15px]"
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
