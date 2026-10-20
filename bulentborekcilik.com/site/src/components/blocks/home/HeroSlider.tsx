import { Fragment } from 'react'

import { isMediaDoc, isVideo, Media, mediaUrl } from '@/components/ui/Media'
import type { Setting } from '@/payload-types'

import type { BlockProps } from '../types'
import { ArrowButton } from './ArrowButton'
import { LegacyScript } from './LegacyScript'
import { PRELOADER_CLASS, PRELOADER_INNER, PRELOADER_STYLE } from './markup'
import { HERO_VIDEO_SCRIPT, INTRO_SCRIPT } from './scripts'

const TITLE_CLASS =
  'title min-[1025px]:translate-y-[240%] text-from-34 text-to-120 text-white font-medium tracking-[-5px] font-secondary italic max-2xl:tracking-[-3px] max-xl:tracking-[-2px] max-lg:tracking-[-1px] max-md:tracking-[-0.5px] capitalize leading-[1.1] md:max-w-800'

/** The intro locks the document while it runs (html.home-intro-locked, @push('head') in the view). */
const INTRO_LOCK_STYLE = `@media (min-width: 1025px) {
html.home-intro-locked,
html.home-intro-locked body {
overflow: hidden !important;
}
}`

/** The class the hero view pushed onto <html> (@push('html-class')); intro-script removes it when done. */
export const HOME_INTRO_HTML_CLASS = 'home-intro-locked'

/** Laravel's filled(): a string of only whitespace counts as empty (the editor can save a lone space). */
const filled = (value: string | null | undefined): value is string => Boolean(value?.trim())
const orNull = (value: string | null | undefined) => (filled(value) ? value : null)

const title = (s: string) => s.replace(/\b\p{L}/gu, (c) => c.toUpperCase())

/** setting('social.accounts') as the hero lists them: label "Twitter X", icon `icon-x`. */
function heroSocials(settings: Setting) {
  return (settings.social?.accounts ?? [])
    .filter((account) => account.url)
    .map((account) => {
      const platform = String(account.platform ?? '')
      return {
        url: account.url,
        label: title(platform.replace(/-/g, ' ')),
        icon: `icon-${platform === 'twitter' || platform === 'twitter-x' ? 'x' : platform}`,
      }
    })
}

/**
 * Port of page-blocks/home/partials/preloader.blade.php: the desktop intro's preloader, which the
 * view pushed to `before-main` (it sits before <main>, so main stacks above it). The shell renders
 * it through `beforeMain` (see BlocksBeforeMain).
 */
export function HomeHeroPreloader() {
  return (
    <>
      <style href="home-hero-preloader" precedence="default">
        {PRELOADER_STYLE}
      </style>
      <div className={PRELOADER_CLASS} dangerouslySetInnerHTML={{ __html: PRELOADER_INNER }} />
    </>
  )
}

/** Port of page-blocks/home/hero-slider.blade.php + HeroSliderBlock::renderData() (hero-modul-1) and its intro-script. */
export function HomeHeroSlider({ block, ctx }: BlockProps<'homeHeroSlider'>) {
  const { t, settings } = ctx
  const heading = orNull(block.heading) ?? orNull(ctx.page?.title)
  const eyebrow = orNull(block.eyebrow)
  const eyebrowHighlight = orNull(block.eyebrow_highlight)
  // The view tested every text with filled(), so whitespace-only values print nothing.
  const slides = (block.slides ?? [])
    .filter(Boolean)
    .map((slide) => ({ ...slide, title: orNull(slide.title), subtitle: orNull(slide.subtitle), description: orNull(slide.description) }))
  // The dark layer keeps wording readable; with no wording it only dulls the artwork.
  const hasText = Boolean(eyebrow || eyebrowHighlight || slides.some((s) => s.title || s.subtitle || s.description))
  const socials = heroSocials(settings)

  return (
    <>
      <style href="home-intro-lock" precedence="default">
        {INTRO_LOCK_STYLE}
      </style>
      <section className="following-cursor-wrapper min-[1025px]:opacity-0 min-[1025px]:scale-50 relative lg:h-[calc(100svh-95px)] max-lg:h-[calc(100svh-95px)] max-sm:w-full max-sm:h-[min(177.78vw,calc(100svh-76px))] lg:pt-96 overflow-clip">
        <div className="black-overlay min-[1025px]:scale-50 absolute-full bg-black -z-1 max-[1024px]:hidden"></div>
        {hasText ? <div className="cursor-overlay lg:rounded-[45px] absolute-full bg-black/30 z-5 pointer-events-none"></div> : null}
        <div className="absolute-full lg:pointer-events-auto">
          <div className="swiperHeroImage swiper-overlay lg:rounded-[45px] h-full overflow-clip">
            <div className="swiper-wrapper">
              {slides.map((slide, i) => {
                const media = isMediaDoc(slide.media) ? slide.media : null
                const mobileMedia = isMediaDoc(slide.mobile_media) ? slide.mobile_media : null
                const hasVideo = isVideo(media) || isVideo(mobileMedia)
                // With a phone-only media the normal one is hidden below 768 and the phone one above it.
                const copies = [
                  { breakpoint: 'desktop', copy: media, field: slide.media, hidden: 'max-sm:hidden' },
                  ...(mobileMedia ? [{ breakpoint: 'mobile', copy: mobileMedia, field: slide.mobile_media, hidden: 'sm:hidden' }] : []),
                ]
                return (
                  <div key={slide.id ?? i} {...(hasVideo ? { 'data-swiper-autoplay': '19000' } : {})} className="swiper-slide">
                    {copies.map(({ breakpoint, copy, field, hidden }) => (
                      <div key={breakpoint} className={`${isVideo(copy) ? 'video' : 'image'} size-full overflow-clip ${mobileMedia ? hidden : ''}`}>
                        {mobileMedia && hasVideo && isVideo(copy) ? (
                          // CSS hiding does not stop a video from downloading, so HERO_VIDEO_SCRIPT sets the src on the copy that matches the width.
                          <video
                            data-hero-src={mediaUrl(copy) ?? undefined}
                            data-hero-media={breakpoint}
                            preload="none"
                            muted
                            loop
                            playsInline
                            data-swiper-parallax="70%"
                            className="full-cover"
                          ></video>
                        ) : (
                          <Media
                            media={field}
                            fallbackMedia={settings.general?.defaultImage}
                            alt={slide.title ?? undefined}
                            className="full-cover"
                            data-swiper-parallax="70%"
                          />
                        )}
                      </div>
                    ))}
                  </div>
                )
              })}
            </div>
          </div>
        </div>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-5 h-1/2 bg-linear-to-t from-black/70 via-black/30 to-transparent min-[1280px]:hidden" aria-hidden="true"></div>
        <div className="container lg:pointer-events-none h-full max-sm:px-20 relative z-10 pb-from-20 pb-to-50 pt-from-30 pt-to-120 max-lg:pt-80 max-md:pt-60">
          <div className="wrapper flex flex-col justify-end gap-from-30 gap-to-60 h-full max-md:gap-15">
            <div>
              {eyebrow || eyebrowHighlight ? (
                <div className="desc-item text-from-16 text-to-20 text-white pb-from-20 pb-to-40 font-light [&_strong]:font-semibold [&_strong]:font-secondary tracking-[-0.5px] max-md:tracking-[-0.5px] max-md:text-center">
                  {eyebrow} <br />
                  <strong>{eyebrowHighlight}</strong>
                </div>
              ) : null}
              <div className="swiperHeroText overflow-clip pointer-events-none">
                <div className="swiper-wrapper">
                  {slides.map((slide, i) => {
                    const first = i === 0
                    const titles = (
                      <>
                        {slide.title ? <div className={TITLE_CLASS}>{slide.title}</div> : null}
                        {slide.subtitle ? <div className={TITLE_CLASS}>{slide.subtitle}</div> : null}
                      </>
                    )
                    return (
                      <div key={slide.id ?? i} className="swiper-slide group">
                        <div className="flex flex-col items-start max-md:items-center max-md:text-center gap-from-15 gap-to-35">
                          {/* The first slide is revealed by the intro; the rest fade in as they become active. */}
                          <div
                            className={`flex flex-col items-start max-md:items-center max-md:text-center w-full ${first ? '' : 'item md:max-w-800 opacity-0 translate-y-10 group-slide-active:opacity-100 group-slide-active:translate-y-0 duration-500 group-slide-active:delay-500'}`}
                          >
                            {/* The first slide's title is the page's h1; with no slide text the page name is the invisible h1. */}
                            {first && slide.title ? (
                              <h1 className="contents">{titles}</h1>
                            ) : (
                              <Fragment>
                                {first && heading ? <h1 className="sr-only">{heading}</h1> : null}
                                {titles}
                              </Fragment>
                            )}
                          </div>
                          {slide.description ? <div className="text-from-16 text-to-18 text-white font-light">{slide.description}</div> : null}
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>
            <div className="desc-wrapper flex-between gap-from-15 gap-to-30 max-md:flex-col max-md:items-center max-md:text-center">
              <ul className="flex items-center gap-from-12 gap-to-20 cursor-click cursor-auto pointer-events-auto">
                {socials.map((social, i) => (
                  <li key={i} className="relative group/i">
                    <a
                      href={social.url}
                      target="_blank"
                      rel="noopener"
                      title={social.label}
                      aria-label={social.label}
                      className={`${social.icon} flex-center text-[16px] relative z-2 p-4 text-white/50 md:group-hover/i:text-primary duration-400`}
                    ></a>
                  </li>
                ))}
              </ul>
              <div className="flex flex-col items-center cursor-click cursor-auto pointer-events-auto">
                <div className="wrapper flex-center gap-20">
                  <ArrowButton
                    className="swiperHeroText-prev"
                    label={t('Önceki')}
                    rotation="rotate-90"
                    ring="border-white/30"
                    outerClassName="outer stroke-white duration-500 md:group-hover/button:[stroke-dashoffset:0]!"
                    iconColor="text-white"
                  />
                  <div className="text-[14px] text-white font-bold max-md:hidden tracking-[1.9px] max-lg:tracking-[1px] max-md:tracking-[0.5px]">{t('Sıradakini Gör')}</div>
                  <ArrowButton
                    className="swiperHeroText-next"
                    label={t('Sonraki')}
                    rotation="-rotate-90"
                    ring="border-white/30"
                    outerClassName="outer stroke-white"
                    iconColor="text-white"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <LegacyScript code={INTRO_SCRIPT} afterRuntime />
      <LegacyScript code={HERO_VIDEO_SCRIPT} />
    </>
  )
}
