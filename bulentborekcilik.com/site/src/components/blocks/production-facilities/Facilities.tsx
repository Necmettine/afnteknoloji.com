import { Media } from '@/components/ui/Media'
import type { T } from '@/lib/i18n'
import type { ProductionFacilitiesFacilitiesBlock } from '@/payload-types'

import type { BlockContext, BlockProps } from '../types'

type Item = NonNullable<ProductionFacilitiesFacilitiesBlock['items']>[number]

const itemsOf = (block: ProductionFacilitiesFacilitiesBlock) => (block.items ?? []).filter((item) => item?.title)

// The inline onclick of the popup's backdrop and close button. React drops inline on* handlers,
// so the same statements run through Alpine (x-data on the elements, started on the server HTML).
const CLOSE_POPUPS =
  "document.querySelectorAll('[data-click-group=product-facilities]').forEach((el) => el.classList.remove('toggle')); document.body.classList.remove('overflow-hidden')"

/** page-blocks/production-facilities/partials/directions.blade.php */
function Directions({ item, t }: { item: Item; t: T }) {
  if (!item.directions_url) return null
  return (
    <a
      href={item.directions_url}
      target="_blank"
      rel="noopener"
      className="group/icon flex items-center gap-12 bg-[#F4F4F4] rounded-full hover:bg-primary duration-450 h-60 max-md:h-50 px-30 max-lg:px-20 max-md:px15"
    >
      <i className="icon-pin text-primary group-hover/icon:text-white duration-450 flex items-center justify-center text-from-16 text-to-18" aria-hidden="true"></i>
      <span className="text-16 text-black group-hover/icon:text-white duration-450 font-medium">{t('Yol Tarifi Al')}</span>
    </a>
  )
}

/**
 * The facilities' info popups, which the view pushed to `before-main` (the prototype puts them
 * before <main>, outside its stacking context). The shell renders them through `beforeMain`
 * (see BlocksBeforeMain in ../home/BeforeMain.tsx).
 */
export function FacilitiesPopups({ block, ctx }: { block: ProductionFacilitiesFacilitiesBlock; ctx: Omit<BlockContext, 'index'> }) {
  const { t } = ctx
  return (
    <>
      {itemsOf(block).map((item, i) => (
        <div
          key={item.id ?? i}
          data-click-target={`product-facilities-${i}`}
          data-click-group="product-facilities"
          className="request-wrapper group/search toggle:pointer-events-auto toggle:opacity-100 pointer-events-none fixed z-200 flex h-full w-full items-center justify-center opacity-0 duration-500 max-lg:px-30 md:h-dvh md:bg-black/50"
          data-lenis-prevent=""
        >
          <div
            className="group-toggle/search:pointer-events-auto group-toggle/search:opacity-100 pointer-events-none absolute top-[-100vh] left-[-100vw] h-[200vh] w-[200vw] cursor-pointer opacity-0 duration-500 max-md:hidden"
            x-data=""
            {...{ 'x-on:click': CLOSE_POPUPS }}
          ></div>
          <div className="wrapper absolute top-1/2 left-1/2 flex h-auto max-h-full -translate-x-1/2 -translate-y-1/2 flex-col items-start overflow-y-auto bg-[#1E1E1E] duration-500 max-md:h-[calc(100dvh)] max-md:w-full max-md:bg-white md:w-full md:max-w-800">
            <div className="before:absolute-full p-from-20 p-to-60 relative flex flex-col gap-15 bg-[#1E1E1E] before:pointer-events-none before:-z-1 max-md:w-full md:w-full md:max-w-800 h-full">
              <div className="flex items-center justify-end gap-15 duration-500 md:absolute md:top-20 md:right-20 md:hover:rotate-180">
                <div x-data="" {...{ 'x-on:click': CLOSE_POPUPS }} className="group toggle cursor-pointer" role="button" aria-label={t('Kapat')}>
                  <svg className="size-25" xmlns="http://www.w3.org/2000/svg" width="35" height="35" viewBox="0 0 35 35" fill="none" aria-hidden="true">
                    <path d="M0.353516 0.353546L34.3535 34.3535" stroke="white" />
                    <path d="M34.3535 0.353546L0.353516 34.3535" stroke="white" />
                  </svg>
                </div>
              </div>
              <div className="flex flex-col items-start justify-between gap-from-15 gap-to-30">
                {item.popup_image ? (
                  <div className="image w-full h-300">
                    <Media media={item.popup_image} fallbackMedia={ctx.settings.general?.defaultImage} alt={item.title} className="full-cover" loading="lazy" />
                  </div>
                ) : null}
                <article className="prose [--prose-color:var(--color-white)]">
                  {item.popup_title ? <h2>{item.popup_title}</h2> : null}
                  {item.popup_text ? <p>{item.popup_text}</p> : null}
                </article>
                <Directions item={item} t={t} />
              </div>
            </div>
          </div>
        </div>
      ))}
    </>
  )
}

/** Port of page-blocks/production-facilities/facilities.blade.php (slider script: legacy interaction.js). */
export function ProductionFacilitiesFacilities({ block, ctx }: BlockProps<'productionFacilitiesFacilities'>) {
  const { t, settings } = ctx
  const items = itemsOf(block)
  if (!items.length) return null
  const last = items.length - 1

  return (
    <section className="relative lg:mx-30 lg:mb-30 pt-95 lg:h-[calc(100svh-30px)] lg:min-h-700 md:max-h-1080 lg:before:absolute lg:before:top-0 lg:before:-inset-x-30 lg:before:h-1/3 lg:before:bg-[#1E1E1E] lg:before:-z-2 lg:before:pointer-events-none">
      <div className="wrapper h-full">
        <div className="swiperFactoryImages overflow-hidden isolate absolute-full -z-1 lg:before:rounded-[30px] lg:rounded-[30px] before:absolute before:top-0 before:left-0 before:w-full before:h-full before:[background:linear-gradient(70deg,rgba(0,0,0,0.50)_19.93%,rgba(0,0,0,0.00)_44.11%),linear-gradient(0deg,rgba(0,0,0,0.20)_0%,rgba(0,0,0,0.20)_100%)] before:z-2 before:pointer-events-none">
          <div className="swiper-wrapper">
            {items.map((item, i) => (
              <div key={item.id ?? i} className="swiper-slide">
                <div className="image w-full h-full">
                  <Media
                    media={item.image}
                    fallbackMedia={settings.general?.defaultImage}
                    alt={item.title}
                    className="full-cover"
                    width="1840"
                    height="880"
                    loading={i === 0 ? 'eager' : 'lazy'}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="h-full pb-75 max-xl:pb-62.5 max-lg:pb-53 max-md:pb-0">
          <div className="container h-full py-80 max-lg:py-120 max-md:py-40 max-sm:py-30 grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] items-end gap-15 max-md:gap-40 max-md:grid-cols-1 max-sm:px-20">
            <div className="swiperFactoryText overflow-hidden isolate max-w-700 max-lg:max-w-full">
              <div className="swiper-wrapper">
                {items.map((item, i) => (
                  <div key={item.id ?? i} className="swiper-slide group">
                    <div className="factory-item pt-20 flex flex-col items-start gap-30 max-lg:gap-20 opacity-0 translate-y-10 group-slide-active:opacity-100 group-slide-active:translate-y-0 group-slide-active:delay-500 duration-500">
                      <div className="flex items-center gap-15 max-lg:max-w-350 w-full">
                        <h2 className="text-from-24 text-to-70 text-white leading-none font-secondary italic tracking-[-2.8px] max-xl:tracking-[-2px] max-lg:tracking-[-1px] max-md:tracking-[-0.5px]">
                          {item.title}
                          {item.soon ? ` (${t('Yakında')})` : null}
                        </h2>
                        <div
                          data-click-trigger={`product-facilities-${i}`}
                          data-click-group="product-facilities"
                          data-click-args="self target body-lock group"
                          data-address-id={i}
                          className="-translate-y-20 translate-x-12 max-md:translate-x-5 cursor-pointer group/i"
                          role="button"
                          aria-label={t('Tesis bilgisi')}
                        >
                          <svg className="max-lg:size-40 max-md:size-30" width="49" height="48" viewBox="0 0 49 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                            <ellipse className="md:group-hover/i:fill-black duration-500" cx="24.313" cy="24" rx="24.313" ry="24" fill="#F27007" />
                            <g clipPath={`url(#clip-facility-${i})`}>
                              <path
                                d="M29.344 32.9742L29.0363 34.2157C28.1133 34.5753 27.376 34.849 26.827 35.0372C26.2774 35.2259 25.6388 35.3198 24.9112 35.3198C23.7938 35.3198 22.9247 35.0496 22.3048 34.5129C21.6849 33.9741 21.3749 33.2913 21.3749 32.463C21.3749 32.1424 21.3974 31.8125 21.4442 31.4765C21.4913 31.1401 21.5663 30.7612 21.669 30.3377L22.8224 26.3075C22.9251 25.9216 23.0123 25.556 23.0822 25.2102C23.153 24.8666 23.1871 24.5504 23.1871 24.2658C23.1871 23.7511 23.0792 23.3911 22.8643 23.1887C22.6494 22.9869 22.2393 22.8844 21.6305 22.8844C21.3323 22.8844 21.0258 22.9315 20.7134 23.0227C20.3996 23.1143 20.1314 23.2027 19.9062 23.2849L20.2147 22.0425C20.9703 21.7388 21.6926 21.4787 22.3835 21.2628C23.0745 21.0464 23.7273 20.9381 24.3448 20.9381C25.4545 20.9381 26.3107 21.2028 26.9121 21.7323C27.5134 22.2622 27.8139 22.9491 27.8139 23.7955C27.8139 23.9706 27.7942 24.2792 27.7518 24.7203C27.7103 25.1623 27.6332 25.5673 27.5207 25.9356L26.3721 29.9496C26.278 30.272 26.1933 30.6406 26.1197 31.0553C26.0437 31.4674 26.0074 31.7822 26.0074 31.9933C26.0074 32.5263 26.1278 32.8902 26.3692 33.0837C26.6123 33.2771 27.0311 33.3733 27.6259 33.3733C27.9051 33.3733 28.2228 33.3244 28.5759 33.2284C28.928 33.1324 29.1847 33.048 29.344 32.9742ZM29.6352 16.1223C29.6352 16.8217 29.3682 17.4189 28.8317 17.91C28.2964 18.4029 27.6515 18.6495 26.8971 18.6495C26.1402 18.6495 25.4937 18.4029 24.9524 17.91C24.4121 17.4187 24.1413 16.8217 24.1413 16.1223C24.1413 15.4243 24.4121 14.8261 24.9524 14.3287C25.4927 13.8322 26.1404 13.584 26.8971 13.584C27.6513 13.584 28.2964 13.8328 28.8317 14.3287C29.3686 14.8261 29.6352 15.4245 29.6352 16.1223Z"
                                fill="white"
                              />
                            </g>
                            <defs>
                              <clipPath id={`clip-facility-${i}`}>
                                <rect width="22.0194" height="21.7358" fill="white" transform="translate(13.761 13.584)" />
                              </clipPath>
                            </defs>
                          </svg>
                        </div>
                      </div>
                      <div className="flex max-lg:flex-col max-lg:items-start max-lg:gap-20 items-center gap-from-15 gap-to-40 opacity-0 group-slide-active:opacity-100 duration-450 group-slide-active:delay-800">
                        <Directions item={item} t={t} />
                        {item.address ? <address className="not-italic text-white text-from-16 text-to-20 font-medium max-w-350">{item.address}</address> : null}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="overflow-hidden relative">
              <div className="absolute top-[10%] left-[70%] z-10">
                <div data-intensity="0.2" className="logo-hover gap-20 bg-primary size-from-90 size-to-100 rounded-full flex-center max-md:hidden">
                  <div className="swiperFactoryImages-prev group/button cursor-pointer [&.disabled]:opacity-30 [&.disabled]:pointer-events-none duration-500" role="button" aria-label={t('Önceki')}>
                    <div className="flex-center relative rotate-180 text-from-18 text-to-20">
                      <span className="fake-icon absolute flex-center left-0 top-1/2 -translate-y-1/2 translate-x-[60%] max-md:hidden opacity-0 duration-400 ease-kagitmiadam group-hover/button:translate-x-0 group-hover/button:opacity-100 size-full">
                        <i className="icon-arrow-right-2 flex-center text-white" aria-hidden="true"></i>
                      </span>
                      <i className="real-icon icon-arrow-right-2 flex-center text-white duration-400 ease-sine-ease-in-out md:group-hover/button:translate-x-[-60%] md:group-hover/button:opacity-0" aria-hidden="true"></i>
                    </div>
                  </div>
                  <div className="swiperFactoryImages-next group/button cursor-pointer [&.disabled]:opacity-30 [&.disabled]:pointer-events-none duration-500 text-from-18 text-to-20" role="button" aria-label={t('Sonraki')}>
                    <div className="flex-center relative">
                      <span className="fake-icon absolute flex-center left-0 top-1/2 -translate-y-1/2 translate-x-[-60%] max-md:hidden opacity-0 duration-400 ease-kagitmiadam group-hover/button:translate-x-0 group-hover/button:opacity-100 size-full">
                        <i className="icon-arrow-right-2 flex-center text-white" aria-hidden="true"></i>
                      </span>
                      <i className="real-icon icon-arrow-right-2 flex-center text-white duration-400 ease-sine-ease-in-out md:group-hover/button:translate-x-[60%] md:group-hover/button:opacity-0" aria-hidden="true"></i>
                    </div>
                  </div>
                </div>
              </div>
              <div className="swiperFactory overflow-hidden [mask-image:linear-gradient(to_right,transparent_0%,black_8%,black_92%,transparent_100%)]">
                <div className="swiper-wrapper">
                  {items.map((item, i) => (
                    <div key={item.id ?? i} className="swiper-slide group cursor-pointer">
                      <div className="border border-solid border-white/24 group-slide-active:border-white duration-450 backdrop-blur-md bg-white/7">
                        <div className="image w-full h-200 max-md:h-150 max-sm:h-120 p-10">
                          <Media
                            media={item.thumbnail || item.image}
                            fallbackMedia={settings.general?.defaultImage}
                            alt={item.title}
                            className="full-cover"
                            loading="lazy"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                  <div className="swiper-slide md:hidden!"></div>
                  <div className="swiper-slide md:hidden!"></div>
                </div>
              </div>
            </div>
          </div>
          <div className="md:absolute md:bottom-0 md:left-0 w-full">
            <div className="flex w-full items-stretch overflow-x-auto lg:rounded-b-[30px]">
              {items.map((item, i) => (
                <div
                  key={item.id ?? i}
                  className={['tab-item group/tab min-w-250 flex-1 cursor-pointer', item.soon ? 'relative' : '', i === 0 ? 'active' : ''].filter(Boolean).join(' ')}
                  role="button"
                >
                  {item.soon ? (
                    <div className="absolute top-[10%] right-[17%] max-xl:right-[15%] max-lg:right-[5%] max-md:right-[3%] z-2">
                      <div className="text-soon [&.active]:bg-white [&.active]:text-primary duration-500 text-from-11 text-to-14 text-white font-bold bg-primary rounded-full py-[10px] px-[10px] max-md:p-[5px]">
                        {t('Yakında')}
                      </div>
                    </div>
                  ) : null}
                  <div
                    className={[
                      'h-full flex items-center justify-center text-from-16 text-to-24 text-center text-white p-[20px] max-xl:p-[16px] max-lg:p-[12px] group-[&.active]/tab:bg-primary bg-white/1 backdrop-blur-md border border-solid border-white/24 group-[&.active]/tab:border-primary duration-450',
                      i === 0 ? 'lg:rounded-bl-[30px]' : '',
                      i === last ? 'lg:rounded-br-[30px]' : '',
                    ]
                      .filter(Boolean)
                      .join(' ')}
                  >
                    <span>{item.title}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
