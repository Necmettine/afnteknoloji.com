import { Media, isMediaDoc } from '@/components/ui/Media'
import { locales, translator, type Locale } from '@/lib/i18n'
import type { Page, Setting } from '@/payload-types'

import { HeaderMenu, HeaderMobileMenu } from './Menus'
import { APP_NAME, LOCALE_NAMES, homeUrl, type Menus } from './shared'

/** Flags under public/assets/image/static, as the prototype ships them. */
const flag = (code: string) => `/assets/image/static/${code}.png`

type Props = { locale: Locale; page: Page | null; settings: Setting; menus: Menus; alternateUrl: string }

/**
 * Port of layouts/app/header.blade.php. On the home page the header carries `home`: hidden on
 * desktop until the intro reveals it.
 */
export function Header({ locale, page, settings, menus, alternateUrl }: Props) {
  const t = translator(locale)
  const logo = settings.general?.logo
  const others = locales.filter((code) => code !== locale)

  return (
    <header
      id="header"
      className={`field-header lg:[&.home]:opacity-0 group/header fixed z-100 block border-b border-white/5 w-full bg-[#1E1E1E] duration-500 [&.scroll-up]:-translate-y-full${page?.placeholder === 'home' ? ' home' : ''}`}
    >
      <div className="w-full h-14 bg-primary max-sm:h-7"></div>
      <div className="container max-lg:border-b max-lg:border-white/10 max-sm:px-20">
        <div className="wrapper flex-between gap-from-12 gap-to-30 max-sm:py-4">
          <nav aria-label={t('Ana menü')} className="max-lg:hidden">
            <ul className="flex items-center gap-from-15 gap-to-60">
              <HeaderMenu items={menus.headerLeft} side="left" />
            </ul>
          </nav>
          <a href={homeUrl(locale)} title={t('Anasayfaya Git')} className="image w-full h-80 max-w-590 max-xl:max-w-400 max-lg:max-w-350 max-md:max-w-300 max-sm:max-w-250 max-sm:h-60">
            {isMediaDoc(logo) ? (
              <Media media={logo} alt={APP_NAME} loading="eager" width={589} height={80} className="full-contain max-lg:object-left!" />
            ) : (
              <>
                {/* Tight-cropped and transparent, so it centres on the header and sits flush with the container. */}
                <img className="full-contain max-lg:object-left! max-sm:hidden" width="547" height="91" src="/assets/image/logo/logo-header.svg" alt={APP_NAME} loading="eager" />
                <img className="full-contain max-lg:object-left! sm:hidden" width="589" height="80" src="/assets/image/logo/logo-2.webp" alt={APP_NAME} loading="eager" />
              </>
            )}
          </a>
          <div className="flex items-center gap-from-12 gap-to-50 max-lg:gap-0">
            <nav aria-label={t('İkincil menü')} className="contents">
              <ul className="flex max-lg:flex-col max-lg:items-start items-center max-lg:hidden gap-from-15 gap-to-60 max-lg:absolute max-lg:top-full max-lg:left-0 max-lg:w-full max-lg:bg-[#1E1E1E] max-lg:gap-0 max-lg:h-[calc(100svh-96px)]">
                <HeaderMenu items={menus.headerRight} side="right" />
              </ul>
            </nav>
            {/* Mobile drawer: the left menu, then the right one. */}
            <ul
              data-click-target="mobil-header-menu"
              data-click-group="mobil-header-menu"
              className="flex flex-col items-start gap-from-15 gap-to-60 absolute top-full left-0 w-full bg-[#1E1E1E] gap-0 lg:hidden max-lg:h-[calc(100svh-95px)] max-sm:h-[calc(100svh-75px)] max-lg:overflow-y-auto max-lg:opacity-0 max-lg:pointer-events-none toggle:opacity-100 toggle:pointer-events-auto duration-500"
            >
              <HeaderMobileMenu items={menus.headerLeft} prefix="l" t={t} />
              <HeaderMobileMenu items={menus.headerRight} prefix="r" t={t} />
            </ul>
            <div className="flex items-center gap-10">
              {locales.length > 1 && (
                <div className="flag group/lang relative h-full w-max cursor-pointer items-center gap-10 max-sm:py-5">
                  <div className="group/d relative flex items-center gap-8 py-10 max-lg:gap-5 max-lg:p-5" role="button" aria-haspopup="true" aria-label={t('Dili değiştir')}>
                    <img className="flex-center size-22 shrink-0 rounded-full object-contain" src={flag(locale)} alt="" aria-hidden="true" width="22" height="22" />
                    <span className="text-[16px] font-semibold text-white duration-500 uppercase">{locale}</span>
                    <i className="icon-chevron-down flex-center text-[8px] text-white duration-500 group-[&.active]/lang:rotate-180 lg:group-hover/lang:rotate-180" aria-hidden="true"></i>
                  </div>
                  <div className="flagItem pointer-events-none border border-white/10 absolute top-full left-1/2 z-50 grid w-full min-w-90 -translate-x-1/2 grid-cols-1 gap-5 rounded-[10px] bg-[#1E1E1E] p-5 text-black opacity-0 duration-500 before:absolute before:-top-50 before:left-0 before:h-60 before:w-full max-lg:group-[&.active]/lang:pointer-events-auto max-lg:group-[&.active]/lang:opacity-100 max-lg:before:hidden lg:group-hover/lang:pointer-events-auto lg:group-hover/lang:opacity-100 [&>li>a]:p-5">
                    {others.map((code) => (
                      // The whole row is the link, flag included; the rule only sits between two languages.
                      <a
                        key={code}
                        href={alternateUrl}
                        hrefLang={code}
                        title={LOCALE_NAMES[code]}
                        className="group/langs group/l md:hover:bg-primary block rounded-lg bg-[#1E1E1E] duration-500 [&:not(:last-child)]:border-b [&:not(:last-child)]:border-white/10"
                      >
                        <div className="py-12 mx-auto flex h-full max-w-80 items-center justify-center gap-10 px-7 text-black/90 capitalize duration-500 max-md:p-[5px_5px_5px_5px]">
                          <img className="h-22 w-22 rounded-full object-contain object-center" src={flag(code)} alt="" aria-hidden="true" width="22" height="22" />
                          <span className="relative isolate block overflow-hidden">
                            <span className="text-[16px] block leading-tight font-medium text-white uppercase transition-transform ease-gsap-power2-in-out duration-400 md:group-hover/l:-translate-y-full"> {code} </span>
                            <span className="text-[16px] absolute top-0 left-0 block translate-y-full leading-tight font-medium uppercase md:group-hover/l:ease-gsap-power2-in-out text-white transition-transform duration-400 md:group-hover/l:translate-y-0" aria-hidden="true"> {code} </span>
                          </span>
                        </div>
                      </a>
                    ))}
                  </div>
                </div>
              )}
              <div
                data-click-trigger="mobil-header-menu"
                data-click-group="mobil-header-menu"
                data-click-args="self target body-lock group"
                role="button"
                aria-label={t('Menü')}
                className="menu group/mms clamp-gap-[15-8] relative z-30 hidden cursor-pointer items-center justify-center max-lg:flex"
              >
                <div className="line-field flex h-20 flex-col items-end justify-between">
                  <div className="line group-toggle/mms:translate-y-9 group-toggle/mms:rotate-45 h-2 w-25 bg-white duration-500 sm:w-20"></div>
                  <div className="line group-toggle/mms:translate-x-6 group-toggle/mms:opacity-0 h-2 w-25 bg-white duration-500 sm:w-20"></div>
                  <div className="line group-toggle/mms:-translate-y-9 group-toggle/mms:-rotate-45 h-2 w-25 bg-white duration-500 sm:w-20"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
