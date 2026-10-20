import { after } from 'next/server'

import { blank, fieldName, isEmail, validationMessage } from '@/components/forms/validation'
import { clientIp, isSpam, rateLimit } from '@/components/forms/guard'
import { subscribe } from '@/components/forms/subscribe'
import { activeDealers, districtNames, provinceNames } from '@/components/order/locations'
import { cartLines, localeOf, readCart, writeCart } from '@/lib/cart'
import { translate, type Locale } from '@/lib/i18n'
import { orderNotification, orderThankYou, sendMail } from '@/lib/mail'
import { getSettings, payload } from '@/lib/payload'
import type { Order } from '@/payload-types'

export const dynamic = 'force-dynamic'

/** The checkout's dealer cards: the active dealers of a district (Checkout::dealers()). */
export async function GET(request: Request) {
  const q = new URL(request.url).searchParams
  const dealers = await activeDealers(q.get('province') ?? '', q.get('district') ?? '', localeOf(q.get('locale')))
  return Response.json({ dealers }, { headers: { 'Cache-Control': 'no-store' } })
}

type Body = {
  locale?: string
  url?: string
  data?: Record<string, unknown>
  honeypot?: Record<string, unknown>
}

const str = (v: unknown) => (typeof v === 'string' ? v : v == null ? '' : String(v))

/**
 * Checkout::submit(): validate, store the order with a copy of its lines, mail the orders
 * addresses and the customer, subscribe a consenting customer, empty the cart.
 */
export async function POST(request: Request) {
  const body = (await request.json().catch(() => ({}))) as Body
  const locale: Locale = localeOf(body.locale)
  const t = (k: string, r?: Record<string, string | number>) => translate(locale, k, r)
  const data = body.data ?? {}
  const ip = clientIp(request)

  // guardAgainstFlooding()
  const wait = rateLimit(`order:${ip ?? 'unknown'}`, 3)
  if (wait !== null) {
    return Response.json(
      {
        toast: {
          title: t('Çok fazla istek'),
          message: t('Çok fazla istek gönderdiniz. Lütfen :seconds saniye sonra tekrar deneyin.', { seconds: wait }),
          closeLabel: t('Kapat'),
          duration: 5000,
        },
      },
      { status: 429 },
    )
  }
  if (isSpam(body.honeypot ?? {})) return Response.json({ ignored: true })

  const { state } = await cartLines(locale, await readCart())
  if (state.lines.length === 0) {
    return Response.json({ errors: { cart: t('Formu doldurmak için sepetinize ürün ekleyiniz.') } }, { status: 422 })
  }

  // rules()
  const errors: Record<string, string> = {}
  const name = (k: string) => fieldName(locale, k)
  const v = {
    name: str(data.name),
    email: str(data.email),
    phone: str(data.phone),
    address: str(data.address),
    province: str(data.province),
    district: str(data.district),
    dealer_id: str(data.dealer_id),
    message: str(data.message),
    consent: data.consent === true || data.consent === 'true' || data.consent === '1',
  }
  const required = (key: keyof typeof v, attr: string) => {
    if (blank(v[key])) errors[`data.${key}`] = validationMessage(locale, 'required', attr)
    return !errors[`data.${key}`]
  }
  const max = (key: keyof typeof v, attr: string, n: number) => {
    if (!errors[`data.${key}`] && str(v[key]).length > n) errors[`data.${key}`] = validationMessage(locale, 'max.string', attr, { max: n })
  }

  required('name', name('name'))
  max('name', name('name'), 255)
  if (required('email', name('email')) && !isEmail(v.email)) errors['data.email'] = validationMessage(locale, 'email', name('email'))
  max('email', name('email'), 255)
  required('phone', name('phone'))
  max('phone', name('phone'), 32)
  required('address', name('address'))
  max('address', name('address'), 1000)
  if (required('province', name('province')) && !provinceNames().includes(v.province)) {
    errors['data.province'] = validationMessage(locale, 'in', name('province'))
  }
  if (required('district', name('district')) && !districtNames(v.province).includes(v.district)) {
    errors['data.district'] = validationMessage(locale, 'in', name('district'))
  }
  const dealers = blank(v.province) || blank(v.district) ? [] : await activeDealers(v.province, v.district, locale)
  const dealer = dealers.find((d) => String(d.id) === v.dealer_id)
  if (required('dealer_id', name('dealer')) && !dealer) errors['data.dealer_id'] = validationMessage(locale, 'in', name('dealer'))
  max('message', name('message'), 5000)

  if (Object.keys(errors).length) return Response.json({ errors }, { status: 422 })

  const p = await payload()
  const order = (await p.create({
    collection: 'orders',
    overrideAccess: true,
    data: {
      status: 'new',
      name: v.name,
      email: v.email,
      phone: v.phone,
      address: v.address,
      province: v.province,
      district: v.district,
      dealer: dealer!.id,
      dealerName: dealer!.name,
      message: blank(v.message) ? null : v.message,
      consent: v.consent,
      items: state.lines.map((line) => ({
        variant: line.variantId,
        productName: line.productName,
        variantLabel: line.label,
        portion: line.portion,
        unitPrice: line.unitPrice,
        deposit: line.deposit,
        quantity: line.quantity,
        total: line.total,
      })),
      subtotal: state.subtotal,
      depositTotal: state.depositTotal,
      total: state.total,
      locale,
      url: str(body.url) || null,
      ip,
      userAgent: request.headers.get('user-agent'),
    },
  })) as Order

  await writeCart([])

  // notify(): the team's mail in the panel's language, the customer's in the language they ordered in.
  after(async () => {
    const settings = await getSettings('tr')
    const recipients = settings.email?.orders ?? []
    if (recipients.length) {
      const mail = orderNotification(order, 'tr', fieldNamesFor('tr'), dealer!.address)
      await sendMail(p, { to: recipients, ...mail })
    }
    await sendMail(p, { to: order.email, ...orderThankYou(order, locale) })
    if (order.consent) await subscribe(p, order.email, { locale, url: order.url, ip, phone: order.phone })
  })

  return Response.json({
    number: order.number,
    toast: {
      title: t('Siparişiniz alındı'),
      message: t('Sipariş numaranız :number. En kısa sürede sizinle iletişime geçeceğiz.', { number: order.number ?? '' }),
      closeLabel: t('Kapat'),
      duration: 8000,
    },
  })
}

const fieldNamesFor = (locale: Locale) =>
  Object.fromEntries(['name', 'phone', 'email', 'address', 'province', 'district', 'message', 'consent'].map((k) => [k, fieldName(locale, k)]))

