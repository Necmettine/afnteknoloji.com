import { headers } from 'next/headers'
import type { ReactNode } from 'react'

import { LegacyRuntime } from '@/components/site/LegacyRuntime'
import { RawHtml } from '@/components/site/RawHtml'
import { defaultLocale, type Locale } from '@/lib/i18n'
import { getSettings } from '@/lib/payload'

// Port of resources/views/components/layouts/base.blade.php. The compiled stylesheets are the
// old site's own build (public/build), so the same class names render the same way.
const CONSENT_DEFAULTS = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}
gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',functionality_storage:'denied',personalization_storage:'denied',security_storage:'granted',wait_for_update:500});
(function(){try{var c=localStorage.getItem('cookie_consent');if(c){var p=JSON.parse(c);if((new Date()-new Date(p.timestamp))/(1000*60*60*24*30)<=12){gtag('consent','update',{ad_storage:p.marketing?'granted':'denied',ad_user_data:p.marketing?'granted':'denied',ad_personalization:p.marketing?'granted':'denied',analytics_storage:p.analytics?'granted':'denied',functionality_storage:'granted',personalization_storage:p.marketing?'granted':'denied',security_storage:'granted'});}}}catch(e){}})();`

/** <meta> tags from Settings > Kodlar > head (e.g. Search Console verification) are printed server side. */
function headMetaTags(html?: string | null) {
  return [...(html ?? '').matchAll(/<meta\s+([^>]*?)\/?>/gi)].map((m, i) => {
    const attrs = Object.fromEntries([...m[1].matchAll(/([a-z-]+)="([^"]*)"/gi)].map((a) => [a[1], a[2]]))
    return <meta key={i} {...attrs} />
  })
}

export default async function FrontendLayout({ children }: { children: ReactNode }) {
  const locale = ((await headers()).get('x-locale') as Locale) || defaultLocale
  const settings = await getSettings(locale)
  const production = process.env.VERCEL_ENV === 'production'
  const scripts = settings.scripts ?? {}

  return (
    <html lang={locale} dir="ltr" className="scroll-smooth" suppressHydrationWarning>
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link rel="icon" type="image/png" href="/assets/image/favicon/favicon-96x96.png" sizes="96x96" />
        <link rel="icon" type="image/svg+xml" href="/assets/image/favicon/favicon.svg" />
        <link rel="shortcut icon" href="/assets/image/favicon/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/assets/image/favicon/apple-touch-icon.png" />
        <meta name="apple-mobile-web-app-title" content="Bülent Börekçilik" />
        <link rel="manifest" href="/assets/image/favicon/site.webmanifest" />
        <meta name="theme-color" content="#231F20" />
        <script dangerouslySetInnerHTML={{ __html: CONSENT_DEFAULTS }} />
        <style>{`[x-cloak=""],[x-cloak="x-cloak"],[x-cloak="1"]{display:none!important}`}</style>
        {/* Same order as the old @vite call: the panel theme (notifications, form parts) then the site. */}
        <link rel="stylesheet" href="/build/assets/theme-NiDS6MH1.css" />
        <link rel="stylesheet" href="/build/assets/app-B2abSBVp.css" />
        {production && headMetaTags(scripts.head)}
      </head>
      <body x-data="" className="group/body bg-secondary" suppressHydrationWarning>
        {production && <RawHtml html={scripts.body} />}
        {children}
        <LegacyRuntime />
        {production && <RawHtml html={scripts.footer} />}
      </body>
    </html>
  )
}
