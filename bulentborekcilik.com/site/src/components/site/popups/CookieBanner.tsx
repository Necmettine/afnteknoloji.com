import { Fragment } from 'react'

import type { Locale, T } from '@/lib/i18n'
import { pageUrlByPlaceholder } from '@/lib/payload'
import type { Setting } from '@/payload-types'

import { attrs, esc } from '../chrome/shared'

const PRIMARY_BUTTON =
  'bg-primary lg:hover:bg-primary-hover lg:h-50 flex h-40 w-full cursor-pointer items-center justify-center rounded-[8px] text-[14px] font-medium text-white duration-200'
const SECONDARY_BUTTON =
  'lg:h-50 flex h-40 w-full cursor-pointer items-center justify-center rounded-[8px] border border-black/10 bg-white text-[14px] font-medium text-black duration-200 lg:hover:bg-black/5'

const SWITCH_CLASS = 'relative inline-flex h-24 w-44 shrink-0 cursor-pointer items-center rounded-full duration-200'

/** One consent switch (analytics / marketing), bound to the legacy `cookieConsent` component. */
function Switch({ name, label }: { name: 'analytics' | 'marketing'; label: string }) {
  return (
    <button
      type="button"
      {...attrs({
        'x-on:click': `preferences.${name} = !preferences.${name}`,
        'x-bind:aria-checked': `preferences.${name}.toString()`,
        'x-bind:class': `preferences.${name} ? 'bg-primary' : 'bg-black/15'`,
      })}
      role="switch"
      aria-label={label}
      className={SWITCH_CLASS}
    >
      <span {...attrs({ 'x-bind:class': `preferences.${name} ? 'translate-x-23' : 'translate-x-3'` })} className="size-18 inline-block rounded-full bg-white shadow duration-200"></span>
    </button>
  )
}

/**
 * Port of ui/popups/cookie-banner.blade.php: one bottom-centered card, no modal; the consent
 * settings fold open inside the banner. Driven by the legacy Alpine `cookieConsent` component.
 */
export async function CookieBanner({ settings, locale, t }: { settings: Setting; locale: Locale; t: T }) {
  const content = settings.cookie
  // Seeded buttons carry a `javascript:` placeholder, so anything that is not a real link falls
  // back to the cookie policy page.
  const policy = content?.cookiePolicy
  const action = policy?.action ?? ''
  let policyUrl: string | null = null
  if (policy?.enabled !== false) {
    policyUrl = action && !action.startsWith('javascript:') ? action : await pageUrlByPlaceholder('cookie-policy', locale)
  }
  const lines = (content?.description ?? '').split(/\r\n|\r|\n/)

  // <template x-if> bodies are printed as raw markup so React does not hydrate their content.
  const choose = `
            <div class="flex w-full items-center gap-10 max-sm:flex-col">
                <button x-on:click="acceptAll()" class="${PRIMARY_BUTTON}">${esc(t('Kabul Et'))}</button>
                <button x-on:click="rejectAll()" class="${SECONDARY_BUTTON}">${esc(t('Reddet'))}</button>
                <button x-on:click="toggleSettings()" class="${SECONDARY_BUTTON}">${esc(t('Özelleştir'))}</button>
            </div>
        `
  const save = `
            <div class="flex w-full items-center gap-10 max-sm:flex-col">
                <button x-on:click="savePreferences()" class="${PRIMARY_BUTTON}">${esc(t('Kaydet ve Kapat'))}</button>
                <button x-on:click="toggleSettings()" class="${SECONDARY_BUTTON}">${esc(t('Vazgeç'))}</button>
            </div>
        `

  return (
    <div
      {...attrs({
        'x-data': 'cookieConsent()',
        'x-cloak': '',
        'x-on:open-cookie-settings.window': 'openSettings()',
        'x-show': 'showBanner',
        'x-transition:enter': 'transition duration-500',
        'x-transition:enter-start': 'translate-y-[150%] opacity-0',
        'x-transition:enter-end': 'translate-y-0 opacity-100',
        'x-transition:leave': 'transition duration-300',
        'x-transition:leave-start': 'translate-y-0 opacity-100',
        'x-transition:leave-end': 'translate-y-[150%] opacity-0',
      })}
      className="max-w-700 z-100 lg:p-30 fixed bottom-20 left-1/2 flex w-[calc(100%-var(--side-space)*2)] -translate-x-1/2 flex-col gap-20 rounded-[16px] bg-white p-20 shadow-2xl lg:bottom-40"
    >
      <div className="flex items-start justify-between gap-20">
        {/* The icon from the prototype's cookie box, above the text on small screens as there. */}
        <div className="flex grow md:items-center gap-20 max-md:flex-col">
          <img src="/assets/image/cookies.svg" alt="" aria-hidden="true" loading="lazy" width="98" height="92" className="w-64 h-auto shrink-0 max-md:w-48" />
          <div className="flex flex-col gap-10">
            <span className="text-[18px] font-semibold lg:text-[22px]">{content?.title}</span>
            <p className="text-[14px] leading-[140%] text-black/60 lg:text-[16px]">
              {lines.map((line, i) => (
                <Fragment key={i}>
                  {i > 0 && <br />}
                  {line}
                </Fragment>
              ))}{' '}
              {policyUrl && (
                <a href={policyUrl} target={policy?.target || '_self'} className="text-primary/65 lg:hover:text-primary underline duration-200">
                  {policy?.text || t('Çerez Politikası')}
                </a>
              )}
            </p>
          </div>
        </div>
        <button
          type="button"
          {...attrs({ 'x-on:click': 'showBanner = false' })}
          aria-label={t('Kapat')}
          className="size-30 flex shrink-0 cursor-pointer flex-col items-center justify-center rounded-full bg-black/5 p-8 text-black/50 duration-200 lg:size-40 lg:p-10 lg:hover:bg-black/10 lg:hover:text-black"
        >
          <div className="h-2 w-full translate-y-1 rotate-45 rounded-full bg-black"></div>
          <div className="h-2 w-full -translate-y-1 -rotate-45 rounded-full bg-black"></div>
        </button>
      </div>

      {/* The settings, folded away until asked for: a grid whose single row goes from 0fr to 1fr
          lets the height animate without knowing it in advance. */}
      <div className="grid duration-300" {...attrs({ 'x-bind:class': "showSettings ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'" })}>
        <div className="overflow-hidden">
          <div className="flex flex-col">
            <div className="gap-15 flex items-center justify-between border-b border-black/5 py-10">
              <div className="flex flex-col gap-3">
                <span className="text-[14px] font-semibold">{t('Zorunlu Çerezler')}</span>
                <p className="text-[13px] leading-[140%] text-black/50">{t('Web sitesinin düzgün çalışması için gereklidir ve devre dışı bırakılamaz.')}</p>
              </div>
              <span className="shrink-0 rounded-full bg-black/5 px-12 py-5 text-[12px] font-medium text-black/60">{t('Her Zaman Aktif')}</span>
            </div>
            <div className="gap-15 flex items-center justify-between border-b border-black/5 py-10">
              <div className="flex flex-col gap-3">
                <span className="text-[14px] font-semibold">{t('Analitik Çerezler')}</span>
                <p className="text-[13px] leading-[140%] text-black/50">{t('Ziyaretçilerin siteyi nasıl kullandığını anlamamıza yardımcı olur.')}</p>
              </div>
              <Switch name="analytics" label={t('Analitik Çerezler')} />
            </div>
            <div className="gap-15 flex items-center justify-between py-10">
              <div className="flex flex-col gap-3">
                <span className="text-[14px] font-semibold">{t('Pazarlama Çerezleri')}</span>
                <p className="text-[13px] leading-[140%] text-black/50">{t('Size özelleştirilmiş reklamlar göstermek için kullanılır.')}</p>
              </div>
              <Switch name="marketing" label={t('Pazarlama Çerezleri')} />
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-10 max-sm:flex-col">
        <template {...attrs({ 'x-if': '!showSettings' })} dangerouslySetInnerHTML={{ __html: choose }} />
        <template {...attrs({ 'x-if': 'showSettings' })} dangerouslySetInnerHTML={{ __html: save }} />
      </div>
    </div>
  )
}
