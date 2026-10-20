import { randomBytes } from 'node:crypto'

import { translator, type Locale } from '@/lib/i18n'
import { payload } from '@/lib/payload'
import type { Subscriber } from '@/payload-types'

import { fieldNames } from './shared'

/** The public site's base URL, for links in mails. */
const siteUrl = () => (process.env.NEXT_PUBLIC_SERVER_URL || 'https://bulentborekcilik.com').replace(/\/+$/, '')

export const unsubscribeUrl = (token: string) => `${siteUrl()}/unsubscribe/${token}`

type Extra = { phone?: string | null; url?: string | null; ip?: string | null; fields?: Record<string, unknown> | null }

/**
 * Port of Subscription::subscribe(): puts the address on the list (reviving it if it had left)
 * and sends the confirmation mail. Returns null when it is already subscribed: nothing is changed
 * or sent then. Also usable by the order and form routes whose campaign consent was ticked.
 */
export async function subscribe(email: string, locale: Locale, extra: Extra = {}): Promise<Subscriber | null> {
  const p = await payload()
  const existing = (await p.find({ collection: 'subscribers', where: { email: { equals: email } }, limit: 1, depth: 0, overrideAccess: true }))
    .docs[0] as Subscriber | undefined

  if (existing && !existing.unsubscribedAt) return null

  const data = {
    unsubscribedAt: null,
    locale,
    url: extra.url ?? null,
    ip: extra.ip ?? null,
    ...(extra.phone ? { phone: extra.phone } : {}),
    ...(extra.fields ? { fields: extra.fields } : {}),
  }

  // Someone who left and came back is revived rather than duplicated; the mailed token stays.
  const subscriber = (
    existing
      ? await p.update({ collection: 'subscribers', id: existing.id, data, overrideAccess: true })
      : await p.create({
          collection: 'subscribers',
          data: { ...data, email, unsubscribeToken: randomBytes(32).toString('hex') },
          overrideAccess: true,
        })
  ) as Subscriber

  await sendConfirmation(subscriber).catch((error) => p.logger.error({ err: error }, 'Subscription confirmation mail failed'))
  return subscriber
}

/**
 * SubscriptionConfirmationMail (mail/subscription-confirmation.blade.php): the welcome mail with
 * the unsubscribe link, for the case where someone else signed the address up.
 */
async function sendConfirmation(subscriber: Subscriber) {
  const locale: Locale = subscriber.locale === 'en' ? 'en' : 'tr'
  const t = translator(locale)
  const url = unsubscribeUrl(subscriber.unsubscribeToken)
  const font = "font-family:'Segoe UI',Roboto,Helvetica,Arial,sans-serif;"
  const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
  const created = new Date(subscriber.updatedAt || subscriber.createdAt)
  const pad = (n: number) => String(n).padStart(2, '0')
  const date = `${pad(created.getDate())}.${pad(created.getMonth() + 1)}.${created.getFullYear()} ${pad(created.getHours())}:${pad(created.getMinutes())}`
  const subject = t('E-bülten aboneliğiniz onaylandı')

  const html = `<!doctype html><html lang="${locale}"><body style="margin:0;padding:24px;background:#f5f1ea;">
<div style="max-width:600px;margin:0 auto;background:#ffffff;border-radius:12px;padding:32px;">
<h1 style="margin:0 0 6px;${font}font-size:22px;font-weight:700;color:#1E1E1E;">${esc(subject)}</h1>
<p style="margin:0 0 24px;${font}font-size:14px;line-height:21px;color:#444444;">${esc(t('Abone olduğunuz için teşekkürler. Kampanya ve haberlerimizden artık ilk siz haberdar olacaksınız.'))}</p>
<p style="margin:0 0 24px;padding:14px 18px;background:#f5f1ea;border-radius:10px;${font}font-size:13px;line-height:20px;color:#777777;"><strong style="color:#1E1E1E;">${esc(fieldNames[locale].email)}:</strong> ${esc(subscriber.email)} &nbsp;&middot;&nbsp; <strong style="color:#1E1E1E;">${esc(t('Tarih'))}:</strong> ${date}</p>
<p style="margin:0 0 16px;${font}font-size:13px;line-height:20px;color:#777777;">${esc(t('Bu aboneliği siz oluşturmadıysanız ya da e-bültenlerimizi artık almak istemiyorsanız, aşağıdaki bağlantı ile aboneliğinizi dilediğiniz an sonlandırabilirsiniz.'))}</p>
<p style="margin:0;"><a href="${esc(url)}" style="display:inline-block;padding:12px 24px;border-radius:999px;background:#F27007;color:#ffffff;text-decoration:none;${font}font-size:14px;font-weight:600;">${esc(t('Aboneliği Sonlandır'))}</a></p>
<p style="margin:16px 0 0;${font}font-size:12px;line-height:18px;color:#777777;">${esc(t('Buton çalışmazsa bu bağlantıyı tarayıcınıza yapıştırın:'))}<br><a href="${esc(url)}" style="color:#F27007;word-break:break-all;">${esc(url)}</a></p>
<p style="margin:20px 0 0;${font}font-size:13px;line-height:20px;color:#777777;">${esc(t('Bu e-posta otomatik olarak gönderilmiştir, yanıtlamanıza gerek yoktur.'))}</p>
</div></body></html>`

  await (await payload()).sendEmail({ to: subscriber.email, subject, html })
}
