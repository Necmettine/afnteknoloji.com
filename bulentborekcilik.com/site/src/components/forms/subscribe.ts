import { randomBytes } from 'node:crypto'
import type { Payload } from 'payload'

import type { Locale } from '@/lib/i18n'
import { sendMail, siteUrl, subscriptionConfirmation } from '@/lib/mail'
import type { Subscriber } from '@/payload-types'

/**
 * Port of Subscription::subscribe() (app/Models/Management/Subscription.php), called by the
 * checkout and by a form's ticked `consent` box (App\Listeners\SubscribeFromSubmission): an active
 * subscriber is left alone, someone who left is revived rather than duplicated, and the
 * confirmation mail goes out. Never throws.
 */
export async function subscribe(
  payload: Payload,
  email: string,
  attrs: { locale: Locale; url?: string | null; ip?: string | null; phone?: string | null },
): Promise<void> {
  try {
    const existing = (
      await payload.find({ collection: 'subscribers', where: { email: { equals: email } }, limit: 1, depth: 0, overrideAccess: true })
    ).docs[0] as Subscriber | undefined
    if (existing && !existing.unsubscribedAt) return

    const data = {
      email,
      unsubscribedAt: null,
      locale: attrs.locale,
      url: attrs.url ?? null,
      ip: attrs.ip ?? null,
      phone: attrs.phone ?? existing?.phone ?? null,
      unsubscribeToken: existing?.unsubscribeToken || randomBytes(20).toString('hex'),
    }
    const doc = (
      existing
        ? await payload.update({ collection: 'subscribers', id: existing.id, data, overrideAccess: true })
        : await payload.create({ collection: 'subscribers', data, overrideAccess: true })
    ) as Subscriber

    // routes/web.php: unsubscribe/{subscription}
    const mail = subscriptionConfirmation({
      locale: attrs.locale,
      email,
      createdAt: doc.createdAt,
      unsubscribeUrl: `${siteUrl()}/unsubscribe/${doc.unsubscribeToken}`,
    })
    await sendMail(payload, { to: email, ...mail })
  } catch (error) {
    payload.logger.error({ err: error, msg: 'Subscription failed' })
  }
}
