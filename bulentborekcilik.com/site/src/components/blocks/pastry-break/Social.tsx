import { attrs } from '@/components/ui-post/attrs'
import { Media, isVideo, type MediaValue } from '@/components/ui/Media'

import type { BlockProps } from '../types'

/**
 * Port of page-blocks/pastry-break/social.blade.php: "Bizi Takip Edin". The Swipers (.swiperBreakInsta,
 * .swiperBreakOne/Two) are set up by the legacy interaction.js.
 */
export function Social({ block, ctx }: BlockProps<'pastryBreakSocial'>) {
  const { t, settings } = ctx
  const fallbackMedia = settings.general?.defaultImage

  // The three buttons; the addresses come from the Sosyal Medya settings (`twitter` counts as `twitter-x`).
  const accounts: Record<string, string> = {}
  for (const account of settings.social?.accounts ?? []) {
    if (!account?.url) continue
    const platform = String(account.platform) === 'twitter' ? 'twitter-x' : String(account.platform)
    accounts[platform] = account.url
  }
  const hasAccounts = ['youtube', 'instagram', 'twitter-x'].some((p) => p in accounts)

  const post = block.post ?? {}
  const media = (post.media ?? []).filter(Boolean) as MediaValue[]
  const backgrounds = (block.background_images ?? []).filter(Boolean) as MediaValue[]
  // Four drifting columns from one list, each starting further along it.
  const columns = backgrounds.length
    ? [0, 6, 7, 4].map((offset) => {
        const o = offset % backgrounds.length
        return [...backgrounds.slice(o), ...backgrounds.slice(0, o)]
      })
    : []
  const handle = post.handle

  return (
    <section className="relative pb-from-30 pb-to-80 bg-secondary max-md:py-30">
      <div className="max-w-1920 mx-auto">
        <div className="container max-sm:px-20">
          <div
            data-animate="toggle once threshold:0.1"
            {...attrs({ reveal: 'bottom' })}
            className="wrapper grid grid-cols-[minmax(0,1fr)_minmax(0,2fr)] items-center max-md:grid-cols-1"
          >
            <div className="flex flex-col items-start gap-from-15 gap-to-30 relative z-20 max-md:order-2 max-md:pt-30 max-md:items-center max-md:text-center">
              {block.eyebrow ? (
                <div className="text-from-24 text-to-68 max-md:order-2 text-primary md:translate-y-20 font-secondary italic tracking-[-4.7px] max-2xl:tracking-[-3px] max-xl:tracking-[-2px] max-lg:tracking-[-1px] max-md:tracking-[-0.5px] md:-rotate-3">
                  {block.eyebrow}
                </div>
              ) : null}
              {block.title || block.text ? (
                <div className="prose [&_h2]:font-semibold max-md:order-3">
                  {block.title ? <h2>{block.title}</h2> : null}
                  {block.text ? <p>{block.text}</p> : null}
                </div>
              ) : null}
              {hasAccounts && (
                <div className="flex max-xl:flex-wrap items-center gap-5 max-md:justify-center max-md:order-4">
                  {accounts.youtube ? (
                    <a
                      href={accounts.youtube}
                      target="_blank"
                      rel="noopener"
                      className="relative block cursor-pointer group/button max-md:h-50 max-md:flex-center bg-[#D80027] border-2 border-[#D80027] md:hover:border-primary duration-500 z-10 rounded-full max-md:px-20 max-sm:p-0 overflow-hidden isolate gap-from-12 gap-to-24 w-fit max-sm:size-40"
                    >
                      <div className="flex-center gap-10 rounded-full h-55 max-md:h-50 max-sm:h-45 px-20 max-sm:size-40 max-sm:p-0 transform transition-all duration-350 ease-gsap-power2-in-out md:group-hover/button:-translate-y-full">
                        <i className="icon-youtube flex-center text-white md:group-hover/i:text-[#d80027] duration-500 text-from-18 text-to-22"></i>
                        <span className="text-[15px] text-white md:group-hover/i:text-[#d80027] duration-500 font-semibold max-sm:hidden">{t('Abone Ol')}</span>
                      </div>
                      <div className="absolute inset-0 flex-center gap-10 rounded-full transform bg-white translate-y-[120%] max-md:hidden transition-all md:group-hover/button:ease-gsap-power2-in-out duration-350 group-hover/button:translate-y-0">
                        <i className="icon-youtube flex-center text-[#D80027] text-from-18 text-to-22"></i>
                        <span className="text-[15px] text-[#D80027] font-semibold">{t('Abone Ol')}</span>
                      </div>
                    </a>
                  ) : null}
                  {accounts.instagram ? (
                    <a
                      href={accounts.instagram}
                      target="_blank"
                      rel="noopener"
                      className="relative block max-sm:flex-center cursor-pointer group/button after:absolute-full after:bg-linear-to-r after:from-[#2C119B] after:to-[#E21D7B] after:rounded-full duration-500 z-10 rounded-full max-md:px-20 overflow-hidden isolate gap-from-12 gap-to-24 max-sm:p-0 max-sm:size-40 w-fit"
                    >
                      <div className="flex-center relative z-2 gap-10 rounded-full h-55 max-md:h-50 max-sm:h-45 px-20 max-sm:p-0 transform transition-all duration-350 ease-gsap-power2-in-out md:group-hover/button:-translate-y-full">
                        <i className="icon-instagram flex-center text-white md:group-hover/i:text-[#d80027] duration-500 text-from-18 text-to-22"></i>
                        <span className="text-[15px] text-white md:group-hover/i:text-[#d80027] duration-500 font-semibold max-sm:hidden">{t('Takip Et')}</span>
                      </div>
                      <div className="absolute inset-0 z-3 border border-[#2C119B] flex-center gap-10 rounded-full transform bg-white translate-y-[120%] max-md:hidden transition-all md:group-hover/button:ease-gsap-power2-in-out duration-350 group-hover/button:translate-y-0">
                        <i className="icon-instagram flex-center text-[#D80027] text-from-18 text-to-22"></i>
                        <span className="text-[15px] text-[#D80027] font-semibold max-sm:hidden">{t('Takip Et')}</span>
                      </div>
                    </a>
                  ) : null}
                  {accounts['twitter-x'] ? (
                    <a
                      href={accounts['twitter-x']}
                      target="_blank"
                      rel="noopener"
                      className="relative block cursor-pointer group/button bg-black duration-500 z-10 rounded-full max-md:px-20 overflow-hidden isolate gap-from-12 gap-to-24 w-fit max-sm:p-0 max-sm:size-40 max-sm:flex-center"
                    >
                      <div className="flex-center relative z-2 gap-10 rounded-full h-55 max-md:h-50 max-sm:p-0 max-sm:h-45 px-20 transform transition-all duration-350 ease-gsap-power2-in-out md:group-hover/button:-translate-y-full">
                        <i className="icon-x flex-center text-white md:group-hover/i:text-[#d80027] duration-500 text-from-18 text-to-22"></i>
                        <span className="text-[15px] text-white md:group-hover/i:text-[#d80027] duration-500 font-semibold max-sm:hidden">{t('Takip Et')}</span>
                      </div>
                      <div className="absolute inset-0 z-3 border border-[#2C119B] flex-center gap-10 rounded-full transform bg-white translate-y-[120%] max-md:hidden transition-all md:group-hover/button:ease-gsap-power2-in-out duration-350 group-hover/button:translate-y-0">
                        <i className="icon-x flex-center text-black text-from-18 text-to-22"></i>
                        <span className="text-[15px] text-black font-semibold">{t('Takip Et')}</span>
                      </div>
                    </a>
                  ) : null}
                </div>
              )}
              {media.length > 1 && (
                <div className="flex items-center gap-12 max-md:order-1">
                  {(
                    [
                      ['prev', 'rotate-90'],
                      ['next', '-rotate-90'],
                    ] as const
                  ).map(([direction, rotation]) => (
                    <div key={direction} className="logo-hover">
                      <div
                        className={`swiperBreakInsta-${direction} group/button size-from-45 size-to-60 relative flex cursor-pointer items-center justify-center duration-500 [&.disabled]:pointer-events-none [&.disabled]:opacity-30`}
                        role="button"
                        aria-label={direction === 'prev' ? t('Önceki') : t('Sonraki')}
                      >
                        <div className="flex-center! pointer-events-none static! translate-x-0 translate-y-0 cursor-pointer after:hidden">
                          <svg className="size-from-45 size-to-60 relative rounded-full border-2 border-solid border-primary/30 duration-500" width="62" height="62" viewBox="0 0 80 80" fill="none" aria-hidden="true">
                            <circle cx="40" cy="40" r="39.5"></circle>
                            <circle
                              style={{ strokeDasharray: 251.3, strokeDashoffset: 251.3, strokeWidth: '5px' }}
                              className="outer stroke-primary duration-500 md:group-hover/button:[stroke-dashoffset:0]!"
                              cx="40"
                              cy="40"
                              r="40"
                            ></circle>
                          </svg>
                          <i
                            className={`icon icon-chevron-down absolute top-1/2 left-1/2 flex -translate-x-1/2 -translate-y-1/2 ${rotation} items-center justify-center text-primary duration-500`}
                            aria-hidden="true"
                          ></i>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
            <div className="grid grid-cols-4 max-md:grid-cols-1 gap-20 relative max-md:order-1 max-md:justify-items-center">
              {media.length > 0 && (
                <div className="md:absolute-center w-full md:max-w-600 z-20 max-md:mx-auto max-md:max-w-600">
                  <div className="bg-white w-full rounded-[15px] [box-shadow:0_7.259px_72.593px_0_rgba(0,0,0,0.20)]">
                    <div className="flex-between gap-from-15 gap-to-30 px-from-12 px-to-20 py-8">
                      <div className="flex items-center gap-13">
                        <div className="image size-from-30 size-to-50">
                          <img className="full-contain" width="50" height="50" src="/assets/image/break/bb.webp" alt="" aria-hidden="true" />
                        </div>
                        {handle ? <div className="text-[16px] text-black font-medium">{'@' + handle}</div> : null}
                      </div>
                      <div className="flex items-center gap-5" aria-hidden="true">
                        <span className="size-3 bg-black rounded-full"></span>
                        <span className="size-3 bg-black rounded-full"></span>
                        <span className="size-3 bg-black rounded-full"></span>
                      </div>
                    </div>
                    <div className="swiperBreakInsta overflow-clip relative">
                      <div className="swiper-wrapper">
                        {media.map((item, i) => {
                          const video = isVideo(item)
                          return (
                            <div key={i} data-swiper-autoplay={video ? '21000' : undefined} className="swiper-slide">
                              <div className={`${video ? 'video' : 'image'} w-full h-from-350 h-to-550 max-md:h-auto max-md:aspect-10/6 overflow-clip`}>
                                <Media
                                  media={item}
                                  fallbackMedia={fallbackMedia}
                                  alt=""
                                  className="full-cover"
                                  width={550}
                                  height={550}
                                  data-swiper-parallax="70%"
                                  loading={video ? 'eager' : 'lazy'}
                                />
                              </div>
                            </div>
                          )
                        })}
                      </div>
                      <div className="swiperBreakInsta-pagination absolute! bottom-20! left-1/2! -translate-x-1/2! z-20! flex-center!"></div>
                    </div>
                    <div className="p-from-15 p-to-30">
                      <div className="flex-between gap-from-15 gap-to-30 pb-10" aria-hidden="true">
                        <div className="flex items-center gap-12">
                          {[1, 2, 3].map((icon) => (
                            <div key={icon} className="image size-from-18 size-to-22">
                              <img className="full-contain" width="22" height="22" src={`/assets/image/break/icon-${icon}.png`} alt="" />
                            </div>
                          ))}
                        </div>
                        <div className="image size-from-18 size-to-22">
                          <img className="full-contain" width="22" height="22" src="/assets/image/break/icon-4.webp" alt="" />
                        </div>
                      </div>
                      {post.likes ? <div className="text-[16px] text-black font-medium pb-5">{post.likes}</div> : null}
                      {post.caption ? (
                        <div className="text-[16px] text-black/40 [&_strong]:text-black font-light [&_strong]:font-medium pb-5">
                          {handle ? (
                            <>
                              <strong>{handle}</strong>{' '}
                            </>
                          ) : null}
                          {post.caption}
                        </div>
                      ) : null}
                      {post.time ? <div className="text-[14px] text-black/40 font-light">{post.time}</div> : null}
                    </div>
                  </div>
                </div>
              )}
              {columns.length > 0 && (
                <>
                  <div className="absolute left-0 bottom-0 z-3 w-full h-1/3 bg-linear-to-t from-secondary from-5% to-secondary/0 max-md:hidden"></div>
                  <div className="absolute right-0 bottom-0 z-3 w-from-230 w-to-328 h-full bg-linear-to-l from-secondary to-secondary/0 max-md:hidden"></div>
                  <div className="absolute left-0 top-0 z-3 w-full h-1/3 bg-linear-to-b from-secondary from-5% to-secondary/0 max-md:hidden"></div>
                  <div className="absolute left-0 top-0 z-3 w-from-230 w-to-328 h-full bg-linear-to-r from-secondary to-secondary/0 max-md:hidden"></div>
                  {columns.map((column, index) => (
                    <div
                      key={index}
                      className={[
                        'overflow-clip opacity-30 pointer-events-none max-md:hidden',
                        index % 2 === 0 ? 'swiperBreakOne' : 'swiperBreakTwo scale-y-[-1]',
                        index === 0 ? 'lg:h-900 md:h-700' : 'lg:h-750 md:h-600',
                      ].join(' ')}
                      aria-hidden="true"
                    >
                      <div className="swiper-wrapper ease-linear!">
                        {column.map((image, i) => (
                          <div key={i} className="swiper-slide self-stretch! h-auto!">
                            <div className="image w-full h-full aspect-square">
                              <Media media={image} fallbackMedia={fallbackMedia} alt="" className="full-cover rounded-[30px] max-lg:rounded-[20px] max-md:rounded-[15px]" loading="lazy" />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
