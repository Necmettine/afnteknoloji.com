import { NextResponse, type NextRequest } from 'next/server'

import { isSpam } from '@/components/forms/guard'
import { fieldNames, isEmail, validationMessage } from '@/components/site/forms/shared'
import { subscribe } from '@/components/site/forms/subscription'
import { translator, type Locale } from '@/lib/i18n'

/**
 * The footer E-Bülten form's submit (app/Livewire/Form/Subscribe.php::submit). Body:
 * `{ email, consent?, phone?, locale, url }`. Answers `{ errors?, toast? }`; the form dispatches
 * the toast as the `form.success` / `form.error` window event the Livewire component sent.
 */

// WithRateLimiting::rateLimit(3): three attempts a minute per visitor (per server instance here).
const LIMIT = 3
const WINDOW_MS = 60_000
const hits = new Map<string, number[]>()

function rateLimit(key: string): number {
  const now = Date.now()
  const recent = (hits.get(key) ?? []).filter((at) => now - at < WINDOW_MS)
  if (recent.length >= LIMIT) {
    hits.set(key, recent)
    return Math.ceil((recent[0] + WINDOW_MS - now) / 1000)
  }
  recent.push(now)
  hits.set(key, recent)
  if (hits.size > 5000) for (const [k, v] of hits) if (v.every((at) => now - at >= WINDOW_MS)) hits.delete(k)
  return 0
}

const clientIp = (request: NextRequest) =>
  request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || request.headers.get('x-real-ip') || null

export async function POST(request: NextRequest) {
  const body = (await request.json().catch(() => ({}))) as Record<string, unknown>
  const locale: Locale = body.locale === 'en' ? 'en' : 'tr'
  const t = translator(locale)
  const closeLabel = t('Kapat')
  const ip = clientIp(request)

  const wait = rateLimit(ip ?? 'unknown')
  if (wait > 0) {
    const message = t('Çok fazla istek gönderdiniz. Lütfen :seconds saniye sonra tekrar deneyin.', { seconds: wait })
    return NextResponse.json(
      { errors: { 'rate-limit': message }, toast: { type: 'error', title: t('Çok fazla istek'), message, closeLabel, duration: 5000 } },
      { status: 429 },
    )
  }

  // The honeypot (protectAgainstSpam, production only on the old site): a bot is turned away quietly.
  if (isSpam(body)) {
    return NextResponse.json({ errors: {} }, { status: 422 })
  }

  const email = typeof body.email === 'string' ? body.email.trim() : ''
  const errors: Record<string, string> = {}
  const emailName = fieldNames[locale].email
  if (!email) errors.email = validationMessage(locale, 'required', emailName)
  else if (!isEmail(email)) errors.email = validationMessage(locale, 'email', emailName)
  else if (email.length > 255) errors.email = validationMessage(locale, 'max', emailName, { max: 255 })
  // The design asks the reader to accept the information notice before subscribing; callers
  // without a consent box (none today) simply leave the key out.
  if ('consent' in body && body.consent !== true) errors.consent = validationMessage(locale, 'accepted', fieldNames[locale].gdpr)
  if (Object.keys(errors).length) return NextResponse.json({ errors }, { status: 422 })

  const subscriber = await subscribe(email, locale, {
    phone: typeof body.phone === 'string' ? body.phone : null,
    url: typeof body.url === 'string' ? body.url.slice(0, 2000) : null,
    ip,
  })

  // Already on the list: say so and stop. Re-sending the confirmation to someone who never left
  // is mail they did not ask for.
  if (!subscriber) {
    const message = t('Bu adres zaten listede var.')
    return NextResponse.json(
      { errors: { email: message }, toast: { type: 'error', title: t('Zaten abonesiniz'), message, closeLabel, duration: 5000 } },
      { status: 422 },
    )
  }

  return NextResponse.json({
    toast: {
      type: 'success',
      title: t('Aboneliğiniz alındı'),
      message: t('Abone olduğunuz için teşekkürler. Onay e-postası adresinize gönderiliyor.'),
      closeLabel,
      duration: 5000,
    },
  })
}
