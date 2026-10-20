import en from '@/i18n/en.json'
import tr from '@/i18n/tr.json'

export type Locale = 'tr' | 'en'
export const locales: Locale[] = ['tr', 'en']
export const defaultLocale: Locale = 'tr'

const dictionaries: Record<Locale, Record<string, string>> = { tr, en }

/** Route words the old site translated (lang/<locale>/routes.php). */
export const routeWords: Record<Locale, { post: string; cart: string }> = {
  tr: { post: 'blog', cart: 'sepetim' },
  en: { post: 'blog', cart: 'my-cart' },
}

/**
 * Laravel's `__()`: the key is the source string (mostly Turkish), the locale file maps it, and a
 * missing entry prints the key itself. `:name` placeholders are replaced.
 */
export function translate(locale: Locale, key: string, replace: Record<string, string | number> = {}): string {
  let value = dictionaries[locale][key] ?? key
  for (const [name, v] of Object.entries(replace)) value = value.replaceAll(`:${name}`, String(v))
  return value
}

export type T = (key: string, replace?: Record<string, string | number>) => string
export const translator = (locale: Locale): T => (key, replace) => translate(locale, key, replace)

/** `/` for Turkish, `/en/...` for English: the default locale has no prefix (hideDefaultLocaleInURL). */
export function localePath(locale: Locale, path: string): string {
  const clean = path.replace(/^\/+/, '')
  if (locale === defaultLocale) return `/${clean}`
  return clean ? `/${locale}/${clean}` : `/${locale}`
}
