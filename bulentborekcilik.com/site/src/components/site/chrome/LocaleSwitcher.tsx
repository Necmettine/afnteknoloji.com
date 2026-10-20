import { locales, translator, type Locale } from '@/lib/i18n'

import { LOCALE_NAMES } from './shared'

/**
 * The flag polylang_flag_svg() printed: the prototype's flag images (public/assets/image/static)
 * stand in for the polylang SVG set, which is not part of the new site.
 */
function FlagIcon({ code }: { code: Locale }) {
  return <img className="h-16 w-24" src={`/assets/image/static/${code}.png`} alt="" aria-hidden="true" width="24" height="16" />
}

/**
 * Port of ui/locale-switcher.blade.php: a plain list of languages. The header draws its own flag
 * dropdown (layouts/app/header.blade.php); this one was only used outside the site chrome.
 */
export function LocaleSwitcher({ locale, alternateUrl }: { locale: Locale; alternateUrl: string }) {
  if (locales.length <= 1) return null
  const t = translator(locale)
  return (
    <nav aria-label={t('Language')} className="flex items-center gap-8">
      {locales.map((code) =>
        code === locale ? (
          <span key={code} aria-current="true" className="inline-flex items-center gap-6 rounded px-8 py-4 text-sm font-semibold" title={LOCALE_NAMES[code]}>
            <FlagIcon code={code} />
            {code.toUpperCase()}
          </span>
        ) : (
          <a
            key={code}
            rel="alternate"
            hrefLang={code}
            href={alternateUrl}
            className="inline-flex items-center gap-6 rounded px-8 py-4 text-sm opacity-70 transition hover:opacity-100"
            title={LOCALE_NAMES[code]}
          >
            <FlagIcon code={code} />
            {code.toUpperCase()}
          </a>
        ),
      )}
    </nav>
  )
}
