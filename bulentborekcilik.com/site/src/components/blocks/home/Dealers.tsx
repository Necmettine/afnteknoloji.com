import { phoneDisplay } from '@/lib/format'

import type { BlockProps } from '../types'
import { cardImage, getActiveDealers } from './data'
import { LegacyScript } from './LegacyScript'
import { DEALERS_SCRIPT } from './scripts'

const FILTER_ITEM_CLASS = 'group/item dropdown-item border-b border-white/30 py-5 flex cursor-pointer items-center justify-between gap-15 duration-500'
const SUBTITLE_CLASS =
  'text-from-20 text-to-44 text-black [&.active]:hidden tracking-[-2px] max-lg:tracking-[-1px] max-md:tracking-[-0.5px] font-secondary italic py-15 max-md:pt-0'

const escapeHtml = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

/** The <template data-popup-template> markup from the Blade view. */
const popupTemplate = (directions: string) =>
  `<div class="flex flex-col gap-10 p-14">` +
  `<div class="h-110 w-full rounded-[10px] overflow-hidden"><img class="full-cover" alt="" /></div>` +
  `<div class="flex flex-col gap-2">` +
  `<span data-popup-name class="text-[18px] leading-tight text-black font-secondary italic"></span>` +
  `<span data-popup-place class="text-[12px] text-black/45"></span>` +
  `</div>` +
  `<div data-popup-contacts></div>` +
  `<a data-popup-directions target="_blank" rel="noopener" class="flex-center gap-6 h-38 rounded-full bg-primary text-white! text-[13px] font-semibold duration-300 md:hover:bg-black">` +
  `${escapeHtml(directions)} <i class="icon-arrow-right flex-center text-[9px]" aria-hidden="true"></i></a>` +
  `</div>`

type DealerCard = {
  name: string
  place: string
  phone: string | null
  phone_link: string | null | undefined
  email: string | null | undefined
  address: string | null | undefined
  image: string
  srcset: string | null
  lat: number
  lng: number
}

/** page-blocks/home/partials/dealer-contacts.blade.php: phone, email and address (the map popup copies it). */
function DealerContacts({ dealer }: { dealer: DealerCard }) {
  return (
    <div data-dealer-contacts="" className="flex flex-col gap-6 w-full text-[13px] leading-snug text-black/70">
      {dealer.phone ? (
        <a href={`tel:${dealer.phone_link}`} className="flex items-center gap-8 text-black/70! duration-300 md:hover:text-primary!">
          <i className="icon-headset flex-center shrink-0 text-[14px] text-primary" aria-hidden="true"></i>
          <span>{dealer.phone}</span>
        </a>
      ) : null}
      {dealer.email ? (
        <a href={`mailto:${dealer.email}`} className="flex items-center gap-8 min-w-0 text-black/70! duration-300 md:hover:text-primary!">
          <i className="icon-arroba flex-center shrink-0 text-[14px] text-primary" aria-hidden="true"></i>
          <span className="truncate">{dealer.email}</span>
        </a>
      ) : null}
      {dealer.address ? (
        <div className="flex items-start gap-8">
          <i className="icon-map flex-center shrink-0 text-[14px] text-primary mt-1" aria-hidden="true"></i>
          <span className="line-clamp-2">{dealer.address}</span>
        </div>
      ) : null}
    </div>
  )
}

/** Port of page-blocks/home/dealers.blade.php + DealersBlock::renderData() (hero-modul-6); map.js-era dealers-script included. */
export async function HomeDealers({ block, ctx }: BlockProps<'homeDealers'>) {
  const { t, locale, settings } = ctx
  const dealers = await getActiveDealers(locale)

  // Grouped by province in panel order, provinces sorted the Turkish way.
  const groups = new Map<string, DealerCard[]>()
  for (const dealer of dealers) {
    const card: DealerCard = {
      name: dealer.name,
      place: [dealer.district, dealer.province].filter(Boolean).join(' / '),
      phone: dealer.phone ? phoneDisplay(dealer.phone) : null,
      phone_link: dealer.phone,
      email: dealer.email,
      address: dealer.address,
      ...cardImage(dealer.image, settings),
      lat: dealer.latitude,
      lng: dealer.longitude,
    }
    groups.set(dealer.province, [...(groups.get(dealer.province) ?? []), card])
  }
  const collator = new Intl.Collator('tr')
  const cities = [...groups.entries()].sort(([a], [b]) => collator.compare(a, b)).map(([title, list]) => ({ title, dealers: list }))
  const total = cities.reduce((sum, city) => sum + city.dealers.length, 0)
  const options = [
    { value: 'all', label: t('Tümü'), count: total },
    ...cities.map((city) => ({ value: city.title, label: city.title, count: city.dealers.length })),
  ]

  return (
    <section className="relative py-from-15 py-to-30 max-md:py-0 max-w-1920 mx-auto">
      <div className="px-from-15 px-to-30 max-md:p-30 max-sm:p-20">
        <div className="md:h-[90svh] md:min-h-700 md:max-h-1080 md:rounded-[20px] relative max-md:flex max-md:flex-col border border-black/20 px-0 overflow-clip">
          <div id="map" className="z-2 h-full w-full md:rounded-[20px] max-md:aspect-10/6 max-sm:h-350 max-md:h-auto max-md:w-full max-md:shrink-0"></div>
          <div
            data-map-zoom-hint=""
            className="pointer-events-none absolute bottom-15 left-15 z-10 rounded-full border border-black/5 bg-white/80 px-15 py-8 text-[13px] font-medium text-black/60 opacity-100 backdrop-blur-sm duration-300 max-md:hidden [&.active]:opacity-0"
          >
            {t('Yakınlaştırmak için haritaya tıklayın')}
          </div>
          <div
            data-map-panel=""
            className="wrapper md:absolute md:bottom-0 md:right-0 z-20 pl-20 lg:max-w-700 md:max-w-600 w-full pb-0 max-md:static max-md:w-full max-md:max-w-full max-md:pt-0 max-md:h-auto max-lg:px-0"
          >
            <div className="bg-white p-from-15 p-to-30 rounded-tr-[30px] max-lg:rounded-tr-[20px] max-md:rounded-t-none pb-0">
              {block.title ? (
                <h2 className="text-from-20 text-to-60 text-black tracking-[-2.4px] max-lg:tracking-[-1.4px] max-md:tracking-[-0.5px] pb-10">{block.title}</h2>
              ) : null}
              {/* onsubmit="return false" in Blade; React drops inline on* handlers, so Alpine stops the submit. */}
              <form className="w-full pb-20" x-data="" {...{ 'x-on:submit.prevent': '' }}>
                <div className="group relative w-full">
                  <button
                    type="button"
                    aria-label={t('Ara')}
                    className="icon-search text-from-16 text-to-18 flex-center absolute top-1/2 right-10 z-20 -translate-y-1/2 rounded-[20px] cursor-pointer text-primary p-10 duration-500 md:hover:rotate-45"
                  ></button>
                  <input
                    type="search"
                    aria-label={t('Bayi Arayın...')}
                    className="relative h-60 max-md:h-50 w-full max-w-full rounded-[20px] border border-black/10 bg-white pl-20 pr-55 text-[16px] font-semibold text-black duration-500 placeholder:text-[16px] placeholder:text-black/50 focus:border-primary max-md:pr-45 max-sm:h-50 md:hover:border-primary"
                    placeholder={t('Bayi Arayın...')}
                  />
                </div>
              </form>
              <div className="dropdown-select group bg-primary relative z-30 my-auto h-full w-full rounded-[20px] duration-500 max-md:w-full mb-20">
                <div className="selected mx-auto my-auto flex h-60 max-md:h-50 cursor-pointer items-center justify-center gap-15 p-15 max-md:py-10">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="9" viewBox="0 0 20 9" fill="none" aria-hidden="true">
                    <line y1="0.582114" x2="13.8594" y2="0.582114" stroke="white" strokeWidth="1.1639" />
                    <line y1="8.3575" x2="13.8594" y2="8.3575" stroke="white" strokeWidth="1.1639" />
                    <line y1="4.53329" x2="19.1159" y2="4.53329" stroke="white" strokeWidth="1.1639" />
                  </svg>
                  <div className="label-wrap flex items-center justify-center">
                    <div className="label text-from-16 text-to-20 font-medium text-white duration-500 group-[&.open]:text-white md:group-hover:text-white">{t('Filtrele')}</div>
                  </div>
                </div>
                <div
                  className="dropdown scroll-wrapper invisible absolute top-[calc(100%+1px)] left-0 w-full translate-y-15 rounded-[15px] border border-black/10 bg-primary p-15 opacity-0 duration-500 group-[&.open]:visible group-[&.open]:translate-y-10 group-[&.open]:opacity-100"
                  data-lenis-prevent=""
                >
                  <div className="gradient-top pointer-events-none absolute left-0 top-0 h-[35%] w-full z-20 rotate-180 duration-500 [background:linear-gradient(180deg,rgba(254,254,254,0.00)_0%,#f27007_100%)]"></div>
                  <div className="gradient-bottom pointer-events-none absolute bottom-0 left-0 h-[35%] w-full z-20 duration-500 [background:linear-gradient(180deg,rgba(254,254,254,0.00)_0%,#f27007_100%)]"></div>
                  <div className="dropdown-list scroll-lenis-wrapper grid max-h-400 overflow-y-auto relative">
                    {options.map((option) => (
                      <div key={option.value} data-value={option.value} className={FILTER_ITEM_CLASS}>
                        <div className="flex-between gap-from-12 gap-to-24 md:group-hover/item:bg-[#EB8F46] duration-500 rounded-[5px] w-full p-7 max-md:p-5">
                          <div className="item-text font-medium text-from-16 text-to-20 text-white">{option.label}</div>
                          <div className="flex items-center gap-from-8 gap-to-16">
                            <span className="text-[15px] text-white/70 font-medium tabular-nums">{option.count}</span>
                            <span className="text-[16px] text-white/70 font-medium tracking-[-0.5px] py-8 px-30 max-lg:px-20 max-md:px-12 max-md:py-5 border border-white/60 md:group-hover/item:bg-white md:group-hover/item:text-black/70 duration-500 rounded-[5px] flex-center">
                              {t('Seç')}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <input type="hidden" value="all" />
              </div>
              <div className="relative">
                <div className="relative">
                  <div data-subtitle="all" className="active grid grid-rows-[0fr] [&.active]:grid-rows-[1fr] duration-500">
                    <div className="overflow-hidden">
                      <div className={`${SUBTITLE_CLASS} flex items-center gap-12`}>
                        {t('Tüm Bayilerimiz')} <span className="text-from-14 text-to-20 not-italic font-sans text-black/40 tabular-nums">{total}</span>
                      </div>
                    </div>
                  </div>
                  {cities.map((city) => (
                    <div key={city.title} data-subtitle={city.title} className="grid grid-rows-[0fr] [&.active]:grid-rows-[1fr] duration-500">
                      <div className="overflow-hidden">
                        <div className={`${SUBTITLE_CLASS} flex items-center gap-12`}>
                          {t(':city Bayileri', { city: city.title })}{' '}
                          <span className="text-from-14 text-to-20 not-italic font-sans text-black/40 tabular-nums">{city.dealers.length}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="scroll-wrapper relative">
                  <div className="gradient-top pointer-events-none absolute left-0 top-0 h-[25%] w-full z-20 rotate-180 duration-500 [background:linear-gradient(180deg,rgba(254,254,254,0.00)_0%,#FEFEFE_100%)]"></div>
                  <div className="gradient-bottom pointer-events-none absolute bottom-0 left-0 h-[25%] w-full z-20 duration-500 [background:linear-gradient(180deg,rgba(254,254,254,0.00)_0%,#FEFEFE_100%)]"></div>
                  <div className="scroll-lenis-wrapper relative overflow-y-auto h-450 max-h-[38svh]" data-lenis-prevent="">
                    {cities.map((city) => (
                      <div key={city.title} data-title={city.title} className="active scroll-box group grid grid-rows-[0fr] [&.active]:grid-rows-[1fr] duration-500">
                        <div className="overflow-hidden">
                          <div className="flex flex-col items-start w-full gap-from-12 gap-to-24 pb-20 relative">
                            {city.dealers.map((dealer, i) => (
                              <div
                                key={i}
                                className="item active [&:not(.active)]:hidden group/card flex items-start w-full gap-from-12 gap-to-20 bg-[#F5F1E9] rounded-[16px] p-from-12 p-to-16 cursor-pointer border border-transparent duration-300 md:hover:bg-white md:hover:[box-shadow:0_10px_30px_rgba(0,0,0,0.08)] [&.is-selected]:bg-white [&.is-selected]:border-primary [&.is-selected]:[box-shadow:0_10px_30px_rgba(242,112,7,0.18)]"
                                data-city={city.title}
                                data-lat={dealer.lat}
                                data-lng={dealer.lng}
                                // 298 cards (~8,300 elements) sat in one layout: every forced reflow on
                                // the page (SplitText, sliders) paid for all of them, ~190ms each. Only
                                // the 4-5 cards in the list's window are laid out now; the rest keep
                                // their last measured size (194px, the average, until first seen).
                                style={{ contentVisibility: 'auto', containIntrinsicSize: 'auto 194px' }}
                              >
                                <div className="image shrink-0 size-from-80 size-to-110 rounded-[12px] overflow-hidden">
                                  <img
                                    className="full-cover duration-500 md:group-hover/card:scale-105"
                                    width="110"
                                    height="110"
                                    src={dealer.image}
                                    {...(dealer.srcset ? { srcSet: dealer.srcset, sizes: '165px' } : {})}
                                    alt={dealer.name}
                                    loading="lazy"
                                  />
                                </div>
                                <div className="flex flex-col items-start gap-from-8 gap-to-10 min-w-0 flex-1">
                                  <div className="flex flex-col gap-2">
                                    <span data-dealer-name="" className="text-from-16 text-to-20 leading-tight text-black font-secondary italic">
                                      {dealer.name}
                                    </span>
                                    {dealer.place ? (
                                      <span data-dealer-place="" className="text-[13px] text-black/45">
                                        {dealer.place}
                                      </span>
                                    ) : null}
                                  </div>
                                  <DealerContacts dealer={dealer} />
                                  <div className="flex flex-wrap items-center gap-8 pt-2">
                                    <a
                                      data-dealer-directions=""
                                      href={`https://www.google.com/maps/dir/?api=1&destination=${dealer.lat},${dealer.lng}`}
                                      target="_blank"
                                      rel="noopener"
                                      className="inline-flex items-center gap-6 h-34 px-14 rounded-full bg-primary text-white text-[13px] font-semibold duration-300 md:hover:bg-black"
                                    >
                                      {t('Yol Tarifi Al')} <i className="icon-arrow-right flex-center text-[9px]" aria-hidden="true"></i>
                                    </a>
                                    {dealer.phone ? (
                                      <a
                                        href={`tel:${dealer.phone_link}`}
                                        className="inline-flex items-center h-34 px-14 rounded-full border border-black/15 text-[13px] text-black font-medium duration-300 md:hover:border-primary md:hover:text-primary"
                                      >
                                        {t('Hemen Ara')}
                                      </a>
                                    ) : null}
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    ))}
                    <div className="no-result hidden items-center justify-center py-40 text-center text-black text-from-16 text-to-20">{t('Aradığınız şehir bulunamadı')}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* The map popup, filled by dealers-script from the clicked card. Printed as HTML: React cannot
          hydrate children it put inside a <template> (the browser moves them to its content). */}
      <template data-popup-template="" dangerouslySetInnerHTML={{ __html: popupTemplate(t('Yol Tarifi Al')) }} />
      <LegacyScript code={DEALERS_SCRIPT} afterRuntime />
    </section>
  )
}
