import type { Metadata } from 'next'
import { notFound, permanentRedirect, redirect } from 'next/navigation'

import { BlockRenderer } from '@/components/blocks/BlockRenderer'
import { BlocksBeforeMain, HOME_INTRO_HTML_CLASS } from '@/components/blocks/home'
import { CartPage } from '@/components/pages/CartPage'
import { PostPage, getPost } from '@/components/pages/PostPage'
import { AppShell } from '@/components/site/AppShell'
import { mediaUrl } from '@/components/ui/Media'
import { localePath, routeWords, translator, type Locale } from '@/lib/i18n'
import { getMenus, getPageBySlug, getPageIndex, getSettings, payload, slugUrl } from '@/lib/payload'
import type { Page, Post } from '@/payload-types'

type Params = { segments?: string[] }

type Route =
  | { kind: 'page'; locale: Locale; slug: string }
  | { kind: 'post'; locale: Locale; slug: string }
  | { kind: 'cart'; locale: Locale }

/** The old routes: /{page?}, /blog/{post?}, /sepetim (+ /en/... with my-cart). */
function parse(segments: string[] = []): Route | null {
  const parts = segments.map(decodeURIComponent)
  const locale: Locale = parts[0] === 'en' ? 'en' : 'tr'
  const rest = locale === 'en' ? parts.slice(1) : parts
  const words = routeWords[locale]
  if (rest.length === 0) return { kind: 'page', locale, slug: '/' }
  if (rest.length === 1 && rest[0] === words.cart) return { kind: 'cart', locale }
  if (rest[0] === words.post && rest.length === 2) return { kind: 'post', locale, slug: rest[1] }
  if (rest.length === 1) return { kind: 'page', locale, slug: rest[0] }
  return null
}

/** Old URLs kept in the Yönlendirmeler collection, `*` matching any tail (e.g. /product/*). */
async function findRedirect(path: string): Promise<{ to: string; type: string } | null> {
  const res = await (await payload()).find({ collection: 'redirects', limit: 200, depth: 1 })
  for (const r of res.docs as any[]) {
    const from: string = r.from
    const hit = from.endsWith('*') ? path.startsWith(from.slice(0, -1)) : path === from || path === from.replace(/\/$/, '')
    if (!hit) continue
    const to = r.to?.type === 'reference' ? r.to.reference?.value?.slug && `/${r.to.reference.value.slug}` : r.to?.url
    if (to) return { to, type: r.type }
  }
  return null
}

async function alternateFor(route: Route, page?: Page | null, post?: Post | null): Promise<string> {
  const other: Locale = route.locale === 'tr' ? 'en' : 'tr'
  if (route.kind === 'cart') return localePath(other, routeWords[other].cart)
  if (route.kind === 'page' && page) {
    const entry = Object.values(await getPageIndex()).find((e) => e.id === page.id)
    return entry ? slugUrl(other, entry[other]) : localePath(other, '')
  }
  if (route.kind === 'post' && post) {
    const twin = (await (await payload()).findByID({ collection: 'posts', id: post.id, locale: other, depth: 0 })) as Post
    return twin?.slug ? localePath(other, `${routeWords[other].post}/${twin.slug}`) : localePath(other, '')
  }
  return localePath(other, '')
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const route = parse((await params).segments)
  if (!route) return {}
  const settings = await getSettings(route.locale)
  const seo = settings.seo ?? {}
  const site = seo.title || 'Bülent Börekçilik'
  const sep = ` ${seo.separator || '-'} `
  const withSite = (title: string) => (seo.titleBefore ? `${site}${sep}${title}` : `${title}${sep}${site}`)

  let title = site
  let description = seo.description ?? undefined
  let image = mediaUrl(seo.ogImage as any) ?? mediaUrl(settings.general?.defaultImage as any) ?? undefined
  let alternate = localePath(route.locale === 'tr' ? 'en' : 'tr', '')

  if (route.kind === 'page') {
    const page = await getPageBySlug(route.locale, route.slug)
    if (page) {
      title = page.meta?.title || (page.slug === '/' ? site : withSite(page.title))
      description = page.meta?.description || description
      image = mediaUrl(page.meta?.image as any) ?? image
      alternate = await alternateFor(route, page)
    }
  } else if (route.kind === 'post') {
    const post = await getPost(route.locale, route.slug)
    if (post) {
      title = post.meta?.title || withSite(post.title)
      description = post.meta?.description || description
      image = mediaUrl(post.cover as any) ?? image
      alternate = await alternateFor(route, null, post)
    }
  } else {
    title = withSite(translator(route.locale)('Sepetim'))
  }

  const base = process.env.NEXT_PUBLIC_SERVER_URL || 'https://bulentborekcilik.com'
  return {
    metadataBase: new URL(base),
    title,
    description,
    keywords: seo.keywords ?? undefined,
    robots: route.kind === 'cart' ? { index: false, follow: false } : undefined,
    alternates: {
      languages: route.locale === 'tr' ? { en: alternate } : { tr: alternate },
    },
    openGraph: { title, description, images: image ? [image] : undefined, type: 'website', locale: route.locale === 'tr' ? 'tr_TR' : 'en_US' },
    twitter: { card: (seo.twitterCard as any) || 'summary_large_image', site: seo.twitterSite ?? undefined },
  }
}

export default async function SitePage({ params }: { params: Promise<Params> }) {
  const segments = (await params).segments ?? []
  const route = parse(segments)
  const path = '/' + segments.join('/')

  if (!route) {
    const r = await findRedirect(path)
    if (r) (r.type === '302' ? redirect : permanentRedirect)(r.to)
    notFound()
  }

  const [settings, menus] = await Promise.all([getSettings(route.locale), getMenus(route.locale)])
  const t = translator(route.locale)

  if (route.kind === 'cart') {
    return (
      <AppShell locale={route.locale} page={null} settings={settings} menus={menus} alternateUrl={await alternateFor(route)}>
        <CartPage locale={route.locale} settings={settings} />
      </AppShell>
    )
  }

  if (route.kind === 'post') {
    const post = await getPost(route.locale, route.slug)
    if (!post) notFound()
    return (
      <AppShell locale={route.locale} page={null} settings={settings} menus={menus} alternateUrl={await alternateFor(route, null, post)}>
        <PostPage post={post} locale={route.locale} settings={settings} />
      </AppShell>
    )
  }

  const page = await getPageBySlug(route.locale, route.slug)
  if (!page) {
    const r = await findRedirect(path)
    if (r) (r.type === '302' ? redirect : permanentRedirect)(r.to)
    notFound()
  }

  // layouts/default.blade.php and layouts/contact.blade.php
  const isHome = page.placeholder === 'home'
  const isContact = page.placeholder === 'contact'
  const mainClassName = isHome
    ? 'relative pt-95 main-section z-10 block w-full max-lg:pt-96 max-sm:pt-77 overflow-clip'
    : isContact
      ? 'relative z-10 block w-full bg-[#1E1E1E]'
      : // default.blade.php passes `class` as null for every other page, so app.blade.php's
        // fallback classes never applied: live prints `<main id="main" class="">`. Kept as is.
        ''

  const ctx = { locale: route.locale, t, page, settings }
  const hasIntro = (page.layout ?? []).some((b) => b.blockType === 'homeHeroSlider')

  return (
    <AppShell
      beforeMain={
        <>
          {/* @push('html-class'): locks the page before the first paint while the home intro plays. */}
          {hasIntro && <script dangerouslySetInnerHTML={{ __html: `document.documentElement.classList.add('${HOME_INTRO_HTML_CLASS}')` }} />}
          <BlocksBeforeMain blocks={page.layout} ctx={ctx} />
        </>
      }
      locale={route.locale}
      page={page}
      settings={settings}
      menus={menus}
      alternateUrl={await alternateFor(route, page)}
      footer={!isContact}
      mainClassName={mainClassName}
    >
      <BlockRenderer blocks={page.layout} ctx={ctx} />
    </AppShell>
  )
}
