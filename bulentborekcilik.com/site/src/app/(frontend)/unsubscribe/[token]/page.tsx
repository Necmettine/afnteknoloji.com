import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { AppShell } from '@/components/site/AppShell'
import { homeUrl } from '@/components/site/chrome/shared'
import { translator, type Locale } from '@/lib/i18n'
import { getMenus, getSettings, payload } from '@/lib/payload'
import type { Subscriber } from '@/payload-types'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = { robots: { index: false, follow: false } }

/**
 * Port of SubscriptionUnsubscribeController + subscription/unsubscribed.blade.php: the mailed
 * link `unsubscribe/{token}` ends the subscription. Bound by token, never by id, so only whoever
 * holds the link can end it. The page speaks the language the subscriber signed up in.
 */
export default async function UnsubscribePage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params
  if (!/^[A-Za-z0-9]{16,128}$/.test(token)) notFound()

  const p = await payload()
  const subscriber = (await p.find({ collection: 'subscribers', where: { unsubscribeToken: { equals: token } }, limit: 1, depth: 0, overrideAccess: true }))
    .docs[0] as Subscriber | undefined
  if (!subscriber) notFound()

  if (!subscriber.unsubscribedAt) {
    await p.update({ collection: 'subscribers', id: subscriber.id, data: { unsubscribedAt: new Date().toISOString() }, overrideAccess: true })
  }

  const locale: Locale = subscriber.locale === 'en' ? 'en' : 'tr'
  const t = translator(locale)
  const [settings, menus] = await Promise.all([getSettings(locale), getMenus(locale)])

  return (
    <AppShell locale={locale} page={null} settings={settings} menus={menus} alternateUrl={homeUrl(locale === 'tr' ? 'en' : 'tr')}>
      <section className="py-from-100 py-to-200 block w-full">
        <div className="container">
          <div className="flex flex-col items-center gap-24 text-center">
            <h1 className="text-from-26 text-to-45 font-secondary italic leading-[1.15] text-[#1E1E1E]">{t('Aboneliğiniz sonlandırıldı')}</h1>
            <p className="text-from-16 text-to-18 max-w-600 leading-relaxed text-black/60">
              {t(':email adresine artık e-bülten gönderilmeyecek. Fikrinizi değiştirirseniz sayfanın altındaki formdan tekrar abone olabilirsiniz.', { email: subscriber.email })}
            </p>
            <a href={homeUrl(locale)} className="text-[14px] flex-center bg-primary text-white border border-primary md:hover:bg-white md:hover:text-primary rounded-full h-52 px-30 duration-500 font-bold uppercase">
              {t('Ana sayfaya dön')}
            </a>
          </div>
        </div>
      </section>
    </AppShell>
  )
}
