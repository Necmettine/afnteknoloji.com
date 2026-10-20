import { Fragment } from 'react'

import { attrs } from '@/components/ui-post/attrs'
import { Highlight } from '@/components/ui/Highlight'
import { Media, mediaUrl } from '@/components/ui/Media'
import { localePath } from '@/lib/i18n'
import { slugUrl } from '@/lib/payload'

import type { BlockProps } from '../types'

/**
 * Port of page-blocks/pastry-break/hero.blade.php (+ PastryBreak\HeroBlock::renderData): the dark
 * hero, the #catalog-picker (Fancybox inline), the DearFlip triggers and the loading screen. The
 * catalogFlipbook Alpine widget (src/legacy/alpine-components/catalog-flipbook.js) binds to it.
 */
export function Hero({ block, ctx }: BlockProps<'pastryBreakHero'>) {
  const { t, locale, page, settings } = ctx
  const fallbackMedia = settings.general?.defaultImage

  // renderData(): title fallback, breadcrumb, catalogues without a file dropped.
  const title = block.title || page.title || null
  const trail = [{ title: t('Anasayfa'), url: localePath(locale, '') }]
  if (title) trail.push({ title, url: page.slug ? slugUrl(locale, page.slug) : 'javascript:void(0);' })
  const catalogs = (block.catalogs ?? []).filter((c) => Boolean(c.file))
  const catalogData = catalogs.map((c) => ({ url: mediaUrl(c.file) ?? '' }))
  const hasCatalogs = catalogData.length > 0

  return (
    <section className="relative px-20 pt-96 max-sm:pt-76 overflow-clip bg-[#1E1E1E]" x-data={`catalogFlipbook(${JSON.stringify(catalogData)})`}>
      {hasCatalogs && (
        <div id="catalog-picker" className="hidden bg-white! w-full max-w-727! rounded-5! px-from-16! px-to-32! py-from-24! py-to-40!">
          <div className="flex sm:items-center gap-3.5 mb-7 max-sm:flex-col">
            <img src="/assets/image/favicon.svg" alt="" className="size-from-40 size-to-60 flex-center shrink-0" />
            <div>
              <h3 className="text-dark text-2xl -tracking-0.5 m-0">{t('Hangi kataloğu görmek istersiniz?')}</h3>
              <p className="text-black/45 text-sm mt-1 font-sans">{t('Açmak için bir kataloğa tıklayın.')}</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 max-sm:grid-cols-1">
            {catalogs.map((catalog, i) => (
              <button
                key={catalog.id ?? i}
                type="button"
                {...attrs({ 'x-on:click': `window.Fancybox?.close(); openBook(${i})` })}
                className="catalog-pick-btn group/cat cursor-pointer bg-black/5 border border-black/10 rounded-3 p-4 text-left transition-all duration-450 ease-in-out ease-in-out flex flex-col gap-3 hover:bg-primary/10 hover:border-primary/30 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="aspect-1/1.41 w-full bg-dark/5 rounded-2 overflow-hidden relative">
                  <Media
                    media={catalog.cover}
                    fallbackMedia={fallbackMedia}
                    alt={catalog.title ?? ''}
                    width={300}
                    height={424}
                    className="w-full h-auto sm:aspect-3/4 object-cover block"
                    loading="lazy"
                  />
                </div>
                <div>
                  <div className="text-dark font-serif italic text-lg font-semibold mb-0.5 group-hover/cat:text-primary transition-colors">{catalog.title}</div>
                  {catalog.meta ? <div className="text-black/40 text-xs font-sans">{catalog.meta}</div> : null}
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {block.image ? (
        <>
          <div className="max-md:hidden absolute top-1/2 -translate-y-1/2 right-0 w-full h-auto max-w-1400 scale-75 max-2xl:max-w-1200 max-xl:max-w-1000 max-lg:max-w-800 z-2">
            <Media media={block.image} fallbackMedia={fallbackMedia} alt="" className="full-contain" loading="eager" />
          </div>
          <div className="min-[1024px]:hidden absolute inset-0 z-1 pointer-events-none" aria-hidden="true">
            <Media media={block.image} fallbackMedia={fallbackMedia} alt="" className="size-full object-contain object-center opacity-30" loading="eager" />
          </div>
        </>
      ) : null}
      <div className="absolute-center h-full opacity-5 pointer-events-none max-md:hidden">
        <img className="full-contain object-bottom" src="/assets/image/line.webp" alt="" />
      </div>
      <div className="container relative z-10 h-full max-sm:px-20 max-lg:pt-30 max-md:py-60 max-sm:py-40">
        <div className="wrapper flex-col flex justify-end items-center h-full">
          <div className="wrapper flex-col gap-from-12 gap-to-20 flex w-full items-start justify-center text-center md:py-30 max-md:items-center max-md:text-center">
            {trail.length > 1 && (
              <nav
                aria-label={t('Sayfa yolu')}
                data-animate="toggle once threshold:0.1"
                {...attrs({ reveal: 'bottom' })}
                className="wrapper-location relative z-20 flex flex-wrap items-center justify-center gap-10"
              >
                {trail.map((crumb, i) => (
                  <Fragment key={i}>
                    {i > 0 && <span className="icon-arrow-right flex-center text-from-12 text-to-16 text-white/30"></span>}
                    <a
                      href={crumb.url}
                      aria-current={i === trail.length - 1 ? 'page' : undefined}
                      className="text-from-14 text-to-16 text-white/50 md:hover:text-white duration-500"
                    >
                      {crumb.title}
                    </a>
                  </Fragment>
                ))}
              </nav>
            )}
            {title ? (
              <h1 className="split md:opacity-0 text-from-30 text-to-80 md:max-w-600 leading-[1.2] italic font-secondary text-white tracking-[-4px] max-2xl:tracking-[-3px] max-xl:tracking-[-2px] max-lg:tracking-[-1px] max-md:tracking-[-0.5px]">
                {title}
              </h1>
            ) : null}
          </div>
          <div className="flex-center w-full flex-col-reverse gap-15 items-start max-md:items-center">
            <div className="w-full flex-center">
              <button data-scroll=".break-section" className="svg-container cursor-pointer group flex-center relative max-md:hidden">
                <div className="absolute-center flex-center flex-col gap-6">
                  <svg className="group" xmlns="http://www.w3.org/2000/svg" width="21" height="34" viewBox="0 0 21 34" fill="none">
                    <rect className="md:opacity-25 md:group-hover:opacity-100 duration-500" x="0.373407" y="0.373407" width="19.5665" height="32.7104" rx="9.78325" stroke="white" strokeWidth="0.746813" />
                    <path className="md:group-hover:translate-y-5 duration-500" d="M10.1641 8.96094L10.1641 13.7405" stroke="white" strokeWidth="2.3898" strokeLinecap="round" />
                  </svg>
                  <span className="text-[14px] text-white font-light">{t('Kaydır ve Keşfet')}</span>
                </div>
                <svg width="434" height="217" viewBox="0 0 434 217" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M 0.5 216.606 A 216.106 216.106 0 0 1 433.213 216.606" stroke="white" strokeWidth="1" fill="none" opacity="0.15" />
                  <path
                    className="arc-path [stroke-dasharray:680] [stroke-dashoffset:680] [transition:stroke-dashoffset_1.4s_cubic-bezier(0.4,0,0.2,1)] group-hover:[stroke-dashoffset:0]"
                    d="M 0.5 216.606 A 216.106 216.106 0 0 1 433.213 216.606"
                    stroke="white"
                    strokeWidth="1"
                    fill="none"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            </div>
            <div className="md:max-w-549 flex-center flex-col gap-15 items-start max-md:items-center max-md:text-center">
              <img src="/assets/image/favicon.svg" alt={title ?? ''} loading="eager" width="42" height="42" className="w-from-36 w-to-42 h-auto mb-2.5" />
              {block.heading ? (
                <h2 className="text-from-30 text-to-45 italic font-serif -tracking-from-[0.2] -tracking-to-[0.9] text-white *:text-white/50">
                  <Highlight text={block.heading} render={(part) => <span>{part}</span>} />
                </h2>
              ) : null}
              {block.description ? <p className="text-[16px] leading-[1.75] text-white/50">{block.description}</p> : null}
              {hasCatalogs && (
                <div className="flex gap-2.5">
                  <a
                    href="#catalog-picker"
                    title={t('Kataloğa bakın')}
                    data-catalog-picker=""
                    data-fancybox="catalog-picker"
                    data-type="inline"
                    className="group/btn bg-white border-2 md:hover:bg-primary border-primary-accent flex-center shrink-0 shadow-[3px_2px_0_0_var(--color-primary-accent)]! [&_i]:text-primary size-50! md:hover:bg-dark md:hover:[&_i]:text-white inline-flex items-center justify-center gap-from-14 gap-to-28 rounded-full px-from-40 px-to-56 py-from-11 py-to-20 min-w-max visible relative transition-all duration-300 [[disabled]]:[background-image:unset] [[disabled]]:opacity-50 [[disabled]]:pointer-events-none max-xs:w-full p-0! w-auto h-from-44 h-to-60 md:aspect-square rounded-2.5! [&_span]:hidden [&_i]:text-from-24 [&_i]:text-to-32 [&_i]:h-from-24 [&_i]:h-to-32 max-md:w-full"
                  >
                    <span className="text-from-16 text-to-18 font-semibold tracking-[-0.36px] text-primary-accent md:group-hover/btn:text-white md:transition-colors md:duration-300">{t('Kataloğa bakın')}</span>
                    <i className="icon-eye text-from-16 text-to-20 h-from-16 h-to-20 md:transition-colors md:duration-300 flex-center"></i>
                  </a>
                  <a
                    href={catalogData[0].url}
                    title={t('Kataloğu İndir')}
                    download=""
                    className="group/btn bg-white border-2 md:hover:bg-primary border-primary-accent flex-center shrink-0 shadow-[3px_2px_0_0_var(--color-primary-accent)]! [&_i]:text-primary size-50! md:hover:bg-dark md:hover:[&_i]:text-white inline-flex items-center justify-center gap-from-14 gap-to-28 rounded-full px-from-40 px-to-56 py-from-11 py-to-20 min-w-max visible relative transition-all duration-300 [[disabled]]:[background-image:unset] [[disabled]]:opacity-50 [[disabled]]:pointer-events-none max-xs:w-full p-0! w-auto h-from-44 h-to-60 md:aspect-square rounded-2.5! [&_span]:hidden [&_i]:text-from-18 [&_i]:text-to-23 [&_i]:h-from-18 [&_i]:h-to-23 max-md:w-full"
                  >
                    <span className="text-from-16 text-to-18 font-semibold tracking-[-0.36px] text-primary-accent md:group-hover/btn:text-white md:transition-colors md:duration-300">{t('Kataloğu İndir')}</span>
                    <i className="icon-download text-from-16 text-to-20 h-from-16 h-to-20 md:transition-colors md:duration-300 flex-center"></i>
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {hasCatalogs && (
        <>
          <div className="hidden" aria-hidden="true">
            {catalogData.map((catalog, i) => (
              <button
                key={i}
                type="button"
                className="_df_button"
                data-catalog-trigger={String(i)}
                {...attrs({ source: catalog.url, sound: 'false', webgl: 'true', download: 'true', backgroundcolor: 'transparent' })}
              ></button>
            ))}
          </div>

          <div x-cloak="" x-show="loading" style={{ display: 'none' }} className="fixed inset-0 z-999999 bg-[#0a0808]/96 backdrop-blur-md">
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
              <div className="size-11 rounded-full border-3 border-white/10 border-t-primary border-l-primary animate-spin"></div>
              <span className="text-white/50 text-sm font-sans">{t('Katalog yükleniyor...')}</span>
            </div>
          </div>
        </>
      )}
    </section>
  )
}
