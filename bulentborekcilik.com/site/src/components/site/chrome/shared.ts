import type { Locale } from '@/lib/i18n'
import { localePath } from '@/lib/i18n'
import { pageUrlById, slugUrl } from '@/lib/payload'
import type { Menu, Page } from '@/payload-types'

/** config('app.name') on the old site. */
export const APP_NAME = 'Bülent Börekçilik'

/** The languages table: code → native name (the switcher's title). */
export const LOCALE_NAMES: Record<Locale, string> = { tr: 'Türkçe', en: 'English' }

/** getLocalizedUrl(url: '/'): `/` in Turkish, `/en` in English. */
export const homeUrl = (locale: Locale) => localePath(locale, '')

/**
 * Attributes JSX cannot spell or type (Alpine's `x-on:foo.window`, `x-transition:enter`…). React
 * prints unknown attributes with string values as they are, so they reach the HTML unchanged.
 */
export const attrs = (o: Record<string, string>) => o as {}

/** Escapes text for markup written as a string (Alpine <template> bodies). */
export const esc = (s: string | null | undefined) =>
  String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;')

type RawItem = {
  title?: string | null
  page?: (number | null) | Page
  url?: string | null
  newTab?: boolean | null
  children?: RawItem[] | null
}

/** A menu item the way the old `@menu` tree handed it to the menu views. */
export type MenuItem = { title: string; url: string; target: string; children: MenuItem[] }

async function itemUrl(item: RawItem, locale: Locale): Promise<string> {
  const page = item.page
  if (page && typeof page === 'object') return slugUrl(locale, page.slug)
  if (typeof page === 'number') return (await pageUrlById(page, locale)) ?? item.url ?? ''
  return item.url ?? ''
}

/** Resolves page links; items without a title are dropped like the old menu builder did. */
export async function resolveMenu(items: RawItem[] | null | undefined, locale: Locale): Promise<MenuItem[]> {
  return Promise.all(
    (items ?? [])
      .filter((item) => item.title)
      .map(async (item) => ({
        title: item.title as string,
        url: await itemUrl(item, locale),
        target: item.newTab ? '_blank' : '_self',
        children: await resolveMenu(item.children, locale),
      })),
  )
}

export type Menus = Record<'headerLeft' | 'headerRight' | 'footer' | 'law', MenuItem[]>

export async function resolveMenus(menus: Menu, locale: Locale): Promise<Menus> {
  const [headerLeft, headerRight, footer, law] = await Promise.all([
    resolveMenu(menus.headerLeft, locale),
    resolveMenu(menus.headerRight, locale),
    resolveMenu(menus.footer, locale),
    resolveMenu(menus.law, locale),
  ])
  return { headerLeft, headerRight, footer, law }
}

/** `$item->url ?: 'javascript:void(0)'` */
export const hrefOf = (item: MenuItem) => item.url || 'javascript:void(0)'
