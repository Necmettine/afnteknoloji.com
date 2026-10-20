import config from '@payload-config'
import { unstable_cache } from 'next/cache'
import { getPayload } from 'payload'
import { cache } from 'react'

import type { Locale } from './i18n'
import { localePath, routeWords } from './i18n'
import type { Menu, Page, Setting } from '@/payload-types'

export const payload = cache(() => getPayload({ config }))

/**
 * Everything the public site reads is cached under one tag; the panel's afterChange hooks
 * (see src/hooks/revalidate.ts) clear it, so an edit shows up on the next request.
 */
export const SITE_TAG = 'site'
const cached = <A extends unknown[], R>(fn: (...args: A) => Promise<R>, key: string) =>
  unstable_cache(fn, [key], { tags: [SITE_TAG], revalidate: 3600 })

export const getSettings = cached(
  async (locale: Locale) => (await payload()).findGlobal({ slug: 'settings', locale, depth: 1 }) as Promise<Setting>,
  'settings',
)

export const getMenus = cached(
  async (locale: Locale) => (await payload()).findGlobal({ slug: 'menus', locale, depth: 1 }) as Promise<Menu>,
  'menus',
)

/** Placeholder → slug in each locale, for links to system pages (pastry-order, franchising, news…). */
export const getPageIndex = cached(async () => {
  const p = await payload()
  const out: Record<string, { id: number; tr: string; en: string }> = {}
  const [tr, en] = await Promise.all(
    (['tr', 'en'] as const).map((locale) =>
      p.find({ collection: 'pages', locale, limit: 200, depth: 0, select: { slug: true, placeholder: true } }),
    ),
  )
  for (const doc of tr.docs as Page[]) {
    const twin = (en.docs as Page[]).find((d) => d.id === doc.id)
    out[doc.placeholder || `#${doc.id}`] = { id: doc.id, tr: doc.slug, en: twin?.slug || doc.slug }
  }
  return out
}, 'page-index')

export function slugUrl(locale: Locale, slug: string | null | undefined): string {
  if (!slug || slug === '/') return localePath(locale, '')
  return localePath(locale, slug)
}

export async function pageUrlByPlaceholder(placeholder: string, locale: Locale): Promise<string | null> {
  const entry = (await getPageIndex())[placeholder]
  return entry ? slugUrl(locale, entry[locale]) : null
}

export async function pageUrlById(id: number | null | undefined, locale: Locale): Promise<string | null> {
  if (!id) return null
  const entry = Object.values(await getPageIndex()).find((e) => e.id === id)
  return entry ? slugUrl(locale, entry[locale]) : null
}

export const postUrl = (locale: Locale, slug: string) => localePath(locale, `${routeWords[locale].post}/${slug}`)
export const cartUrl = (locale: Locale) => localePath(locale, routeWords[locale].cart)

export const getPageBySlug = cached(async (locale: Locale, slug: string) => {
  const res = await (await payload()).find({
    collection: 'pages',
    locale,
    where: { slug: { equals: slug }, _status: { equals: 'published' } },
    limit: 1,
    depth: 2,
  })
  return (res.docs[0] as Page | undefined) ?? null
}, 'page-by-slug')
