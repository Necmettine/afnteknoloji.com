import type { ReactNode } from 'react'

import { CartBarSlot } from '@/components/order/CartBarSlot'
import { translator, type Locale } from '@/lib/i18n'
import { cartUrl } from '@/lib/payload'
import type { Menu, Page, Setting } from '@/payload-types'

import { Footer } from './chrome/Footer'
import { Header } from './chrome/Header'
import { resolveMenus } from './chrome/shared'
import { CookieBanner } from './popups/CookieBanner'
import { Gdpr } from './popups/Gdpr'
import { Toast } from './popups/Toast'

export type ShellProps = {
  locale: Locale
  page: Page | null
  settings: Setting
  menus: Menu
  /** URL of this page in the other language (locale switcher). */
  alternateUrl: string
  /** The contact page ends on its own section and has no footer. */
  footer?: boolean
  /** <main>'s classes when the page has its own (home, contact); default `main-section relative z-10 block w-full`. */
  mainClassName?: string
  /** Markup that sits beside <main> (the home preloader). */
  beforeMain?: ReactNode
  /** The cart page hides the cart bar; when left out it is recognised by its alternate URL (the other language's cart). */
  onCheckout?: boolean
  children: ReactNode
}

/**
 * Port of layouts/app.blade.php: cart bar, header, <main>, footer and the site-wide popups
 * (toast, GDPR, cookie banner). Header/footer live in ./chrome, the popups in ./popups.
 */
export async function AppShell({ locale, page, settings, menus, alternateUrl, footer = true, mainClassName, beforeMain, onCheckout, children }: ShellProps) {
  const t = translator(locale)
  const resolved = await resolveMenus(menus, locale)
  const isCart = onCheckout ?? alternateUrl === cartUrl(locale === 'tr' ? 'en' : 'tr')

  return (
    <>
      {/* The cart bar, client-rendered so a cached page still shows the visitor's own cart. */}
      <CartBarSlot locale={locale} onCheckout={isCart} />

      <Header locale={locale} page={page} settings={settings} menus={resolved} alternateUrl={alternateUrl} />
      {beforeMain}
      <main id="main" className={mainClassName ?? 'main-section relative z-10 block w-full'}>
        {children}
      </main>

      {footer !== false && <Footer locale={locale} page={page} settings={settings} menus={resolved} />}

      {/* Site-wide singletons, mounted once. */}
      <Toast />
      <Gdpr settings={settings} t={t} />
      <CookieBanner settings={settings} locale={locale} t={t} />
    </>
  )
}
