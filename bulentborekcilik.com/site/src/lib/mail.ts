import type { Payload } from 'payload'

import { formatPrice, phoneDisplay } from './format'
import { localePath, translate, type Locale } from './i18n'
import type { Order } from '@/payload-types'

/**
 * The site's mails, ported from resources/views/components/mail/{layout,button}.blade.php,
 * resources/views/mail/order-notification.blade.php, order-thank-you.blade.php and
 * partials/order-items.blade.php, with config/mail-theme.php's colours inlined.
 *
 * The form builder's own mails lived in the vendor package (not in the source); the form
 * notification and thank-you below are drawn in the same layout.
 */

export const THEME = {
  primary: '#F27007',
  heading: '#1E1E1E',
  body: '#4B4B4B',
  muted: '#84878C',
  cream: '#F5F0EA',
  border: '#E7DFD3',
  footer_bg: '#1E1E1E',
  footer_text: '#F5F0EA',
  footer_muted: '#9C9C9C',
}

const FONT = "'Segoe UI',Roboto,Helvetica,Arial,sans-serif"
export const APP_NAME = 'Bülent Börekçilik'
export const siteUrl = () => (process.env.NEXT_PUBLIC_SERVER_URL || 'https://bulentborekcilik.com').replace(/\/$/, '')

export const esc = (value: unknown) =>
  String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;')

/** {!! nl2br(e($value)) !!} */
const nl2br = (value: unknown) => esc(value).replace(/\r?\n/g, '<br>\n')

/** d.m.Y H:i in Europe/Istanbul */
export function mailDate(value: string | Date | null | undefined): string {
  const d = value ? new Date(value) : new Date()
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Europe/Istanbul',
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    })
      .formatToParts(d)
      .map((p) => [p.type, p.value]),
  )
  return `${parts.day}.${parts.month}.${parts.year} ${parts.hour}:${parts.minute}`
}

/** x-mail.layout */
export function layout(locale: Locale, body: string, preheader?: string | null): string {
  const t = (k: string) => translate(locale, k)
  return `<!DOCTYPE html>
<html lang="${locale}" xmlns="http://www.w3.org/1999/xhtml" xmlns:v="urn:schemas-microsoft-com:vml" xmlns:o="urn:schemas-microsoft-com:office:office">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <meta http-equiv="X-UA-Compatible" content="IE=edge">
        <meta name="color-scheme" content="light only">
        <meta name="supported-color-schemes" content="light">
        <title>${esc(APP_NAME)}</title>
        <!--[if mso]>
    <noscript><xml><o:OfficeDocumentSettings><o:PixelsPerInch>96</o:PixelsPerInch></o:OfficeDocumentSettings></xml></noscript>
    <![endif]-->
        <style>
            html, body { margin: 0 !important; padding: 0 !important; width: 100% !important; background-color: #f4f5f7; }
            * { -ms-text-size-adjust: 100%; -webkit-text-size-adjust: 100%; }
            table, td { mso-table-lspace: 0pt; mso-table-rspace: 0pt; border-collapse: collapse; }
            img { -ms-interpolation-mode: bicubic; border: 0; height: auto; line-height: 100%; outline: none; text-decoration: none; }
            a { color: ${THEME.primary}; }
            @media only screen and (max-width: 600px) {
                .email-card { width: 100% !important; border-radius: 0 !important; }
                .email-pad { padding-left: 24px !important; padding-right: 24px !important; }
            }
        </style>
    </head>
    <body style="margin:0; padding:0; width:100%; background-color:#f4f5f7;">
        ${preheader ? `<div style="display:none; max-height:0; overflow:hidden; mso-hide:all; font-size:1px; line-height:1px; color:#f4f5f7; opacity:0;">${esc(preheader)}</div>` : ''}
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#f4f5f7;">
            <tr>
                <td align="center" style="padding:32px 16px;">
                    <table role="presentation" class="email-card" width="600" cellpadding="0" cellspacing="0" border="0" style="width:600px; max-width:600px; background-color:#ffffff; border-radius:14px; overflow:hidden; box-shadow:0 1px 4px rgba(11,11,11,0.08);">
                        <tr>
                            <td height="5" style="height:5px; background-color:${THEME.primary}; font-size:0; line-height:0;">&nbsp;</td>
                        </tr>
                        <tr>
                            <td align="center" class="email-pad" style="padding:32px 40px 20px;">
                                <img src="${siteUrl()}/assets/image/logo/logo.png" alt="${esc(APP_NAME)}" width="250" height="auto" style="display:block; width:250px; max-width:250px; height:auto; border:0;">
                            </td>
                        </tr>
                        <tr>
                            <td class="email-pad" style="padding:12px 40px 36px; font-family:${FONT}; color:#111617;">
                                ${body}
                            </td>
                        </tr>
                        <tr>
                            <td class="email-pad" style="padding:24px 40px; background-color:${THEME.footer_bg};">
                                <p style="margin:0; font-family:${FONT}; font-size:13px; line-height:20px; color:${THEME.footer_text};">
                                    &copy; ${new Date().getFullYear()} ${esc(APP_NAME)}. ${esc(t('Tüm hakları saklıdır.'))}<br>
                                    <span style="color:${THEME.footer_muted};">${esc(t('Bu e-posta otomatik olarak gönderilmiştir.'))}</span>
                                </p>
                            </td>
                        </tr>
                    </table>
                </td>
            </tr>
        </table>
    </body>
</html>`
}

/** x-mail.button */
export function button(url: string, label: string, color = THEME.primary): string {
  return `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:0;">
    <tr>
        <td align="center" style="border-radius:8px; background-color:${color}; box-shadow:2px 2px 0 0 ${THEME.heading};">
            <a href="${esc(url)}" target="_blank" rel="noopener" style="display:inline-block; padding:14px 30px; font-family:${FONT}; font-size:15px; font-weight:600; line-height:1; color:#ffffff; text-decoration:none; border-radius:8px;">
                ${esc(label)}
            </a>
        </td>
    </tr>
</table>`
}

const h1 = (text: string) =>
  `<h1 style="margin:0 0 6px; font-family:${FONT}; font-size:22px; font-weight:700; color:${THEME.heading};">${esc(text)}</h1>`

const metaBox = (html: string) =>
  `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 24px; background-color:${THEME.cream}; border-radius:10px;">
        <tr>
            <td style="padding:14px 18px; font-family:${FONT}; font-size:13px; line-height:20px; color:${THEME.muted};">${html}</td>
        </tr>
    </table>`

const strong = (text: string) => `<strong style="color:${THEME.heading};">${esc(text)}:</strong>`

/** The two-column label/value table of the notification mails. */
export function dataTable(rows: [string, unknown][]): string {
  const body = rows
    .filter(([, v]) => !(v == null || String(v).trim() === ''))
    .map(
      ([label, value]) => `<tr>
                <td width="38%" valign="top" style="padding:13px 18px; background-color:${THEME.cream}; border-bottom:1px solid ${THEME.border}; font-family:${FONT}; font-size:13px; font-weight:600; color:${THEME.heading};">${esc(label)}</td>
                <td valign="top" style="padding:13px 18px; border-bottom:1px solid ${THEME.border}; font-family:${FONT}; font-size:14px; line-height:21px; color:${THEME.body};">${nl2br(value)}</td>
            </tr>`,
    )
    .join('\n')
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 24px; border:1px solid ${THEME.border}; border-radius:10px; overflow:hidden;">${body}</table>`
}

/** mail/partials/order-items.blade.php */
export function orderItems(order: Order, locale: Locale): string {
  const t = (k: string) => esc(translate(locale, k))
  const head = (label: string, align: string, pad: string) =>
    `<td${align ? ` align="${align}"` : ''} style="padding:${pad}; background-color:${THEME.cream}; border-bottom:1px solid ${THEME.border}; font-family:${FONT}; font-size:12px; font-weight:700; color:${THEME.muted}; text-transform:uppercase;">${label}</td>`
  const rows = order.items
    .map(
      (item) => `<tr>
            <td valign="top" style="padding:13px 18px; border-bottom:1px solid ${THEME.border}; font-family:${FONT}; font-size:14px; line-height:20px; color:${THEME.heading};">
                <strong>${esc(item.productName)}</strong><br>
                <span style="font-size:13px; color:${THEME.muted};">${esc(item.variantLabel)}${item.portion ? ` &middot; ${esc(item.portion)}` : ''}</span><br>
                <span style="font-size:13px; color:${THEME.muted};">${esc(formatPrice(item.unitPrice))}${(item.deposit ?? 0) > 0 ? ` &middot; ${t('DEPOZİTO')}: ${esc(formatPrice(item.deposit))}` : ''}</span>
            </td>
            <td align="center" valign="top" style="padding:13px 10px; border-bottom:1px solid ${THEME.border}; font-family:${FONT}; font-size:14px; color:${THEME.body};">${item.quantity}</td>
            <td align="right" valign="top" style="padding:13px 18px; border-bottom:1px solid ${THEME.border}; font-family:${FONT}; font-size:14px; font-weight:600; color:${THEME.heading}; white-space:nowrap;">${esc(formatPrice(item.total))}</td>
        </tr>`,
    )
    .join('\n')
  const deposit =
    (order.depositTotal ?? 0) > 0
      ? `<tr>
            <td colspan="2" align="right" style="padding:10px 18px; font-family:${FONT}; font-size:13px; color:${THEME.muted};">${t('Ürünler')}</td>
            <td align="right" style="padding:10px 18px; font-family:${FONT}; font-size:14px; color:${THEME.body}; white-space:nowrap;">${esc(formatPrice(order.subtotal))}</td>
        </tr>
        <tr>
            <td colspan="2" align="right" style="padding:0 18px 10px; font-family:${FONT}; font-size:13px; color:${THEME.muted};">${t('DEPOZİTO')}</td>
            <td align="right" style="padding:0 18px 10px; font-family:${FONT}; font-size:14px; color:${THEME.body}; white-space:nowrap;">${esc(formatPrice(order.depositTotal))}</td>
        </tr>`
      : ''
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border:1px solid ${THEME.border}; border-radius:10px; overflow:hidden;">
    <tr>
        ${head(t('Ürün'), '', '12px 18px')}
        ${head(t('Adet'), 'center', '12px 10px')}
        ${head(t('Toplam'), 'right', '12px 18px')}
    </tr>
    ${rows}
    ${deposit}
    <tr>
        <td colspan="2" align="right" style="padding:14px 18px; background-color:${THEME.cream}; font-family:${FONT}; font-size:14px; font-weight:700; color:${THEME.heading};">${t('Genel Toplam')}</td>
        <td align="right" style="padding:14px 18px; background-color:${THEME.cream}; font-family:${FONT}; font-size:16px; font-weight:700; color:${THEME.primary}; white-space:nowrap;">${esc(formatPrice(order.total))}</td>
    </tr>
</table>`
}

/**
 * mail/order-notification.blade.php (App\Mail\OrderMail): to the orders addresses, in the panel's
 * language. `fieldNames` are lang/<locale>/fields.php's labels.
 */
export function orderNotification(order: Order, locale: Locale, fieldNames: Record<string, string>, dealerAddress?: string | null) {
  const t = (k: string, r?: Record<string, string | number>) => translate(locale, k, r)
  const subject = t('Yeni Sipariş: :number', { number: order.number ?? '' })
  const body = `${h1(subject)}
    <p style="margin:0 0 24px; font-family:${FONT}; font-size:14px; line-height:20px; color:${THEME.muted};">
        ${esc(t('Web sitesi üzerinden yeni bir sipariş aldınız. Siparişi seçilen bayiye iletin.'))}
    </p>
    ${metaBox(
      `${strong(t('Tarih'))} ${esc(mailDate(order.createdAt))}<br>${strong(t('Bayi'))} ${esc(order.dealerName)}${
        dealerAddress ? `<br><span>${esc(dealerAddress)}</span>` : ''
      }`,
    )}
    ${dataTable([
      [fieldNames.name, order.name],
      [fieldNames.phone, phoneDisplay(order.phone)],
      [fieldNames.email, order.email],
      [fieldNames.address, order.address],
      [`${fieldNames.province} / ${fieldNames.district}`, `${order.province} / ${order.district}`],
      [fieldNames.message, order.message],
      [fieldNames.consent, order.consent ? t('Evet') : t('Hayır')],
    ])}
    ${orderItems(order, locale)}
    <div style="margin-top:28px;">
        ${button(`${siteUrl()}/cp/collections/orders/${order.id}`, t('Siparişi Görüntüle'))}
    </div>`
  return { subject, html: layout(locale, body, subject) }
}

/** mail/order-thank-you.blade.php (App\Mail\OrderThankYouMail): to the customer, in the language they ordered in. */
export function orderThankYou(order: Order, locale: Locale) {
  const t = (k: string) => translate(locale, k)
  const subject = t('Siparişiniz alındı')
  const body = `${h1(t('Teşekkürler!'))}
    <p style="margin:0 0 24px; font-family:${FONT}; font-size:14px; line-height:21px; color:${THEME.body};">
        ${esc(t('Siparişiniz alındı. Seçtiğiniz bayimiz en kısa sürede sizinle iletişime geçecek.'))}
    </p>
    ${metaBox(
      `${strong(t('Sipariş No'))} ${esc(order.number)}
                &nbsp;&middot;&nbsp;
                ${strong(t('Tarih'))} ${esc(mailDate(order.createdAt))}
                <br>
                ${strong(t('Bayi'))} ${esc(order.dealerName)}`,
    )}
    ${orderItems(order, locale)}
    <div style="margin-top:28px;">
        ${button(siteUrl() + localePath(locale, ''), t('Web Sitesini Ziyaret Et'))}
    </div>
    <p style="margin:24px 0 0; font-family:${FONT}; font-size:13px; line-height:20px; color:${THEME.muted};">
        ${esc(t('Bu e-postaya yanıt vermenize gerek yoktur.'))}
    </p>`
  return { subject, html: layout(locale, body, subject) }
}

export type MailEntry = { key: string; type: string; label: string; value: unknown; display: string }

/** The form builder's notification to the form's recipients (reconstructed in the order mail's look). */
export function formNotification(opts: {
  locale: Locale
  subject: string
  formName: string
  number: string
  createdAt: string
  entries: MailEntry[]
  submissionId?: number | string
}) {
  const t = (k: string) => translate(opts.locale, k)
  const body = `${h1(opts.subject)}
    ${metaBox(`${strong(t('Form No'))} ${esc(opts.number)}
                &nbsp;&middot;&nbsp;
                ${strong(t('Tarih'))} ${esc(mailDate(opts.createdAt))}
                <br>
                ${strong('Form')} ${esc(opts.formName)}`)}
    ${dataTable(opts.entries.map((e) => [e.label, e.display] as [string, unknown]))}
    ${
      opts.submissionId != null
        ? `<div style="margin-top:28px;">${button(`${siteUrl()}/cp/collections/form-submissions/${opts.submissionId}`, opts.formName)}</div>`
        : ''
    }`
  return { subject: opts.subject, html: layout(opts.locale, body, opts.subject) }
}

/** The form builder's thank-you mail to the sender (the form's Teşekkür Maili settings). */
export function formThankYou(opts: { locale: Locale; subject: string; message: string; number: string }) {
  const t = (k: string) => translate(opts.locale, k)
  const body = `${h1(opts.subject)}
    <p style="margin:0 0 24px; font-family:${FONT}; font-size:14px; line-height:21px; color:${THEME.body};">${nl2br(opts.message)}</p>
    ${metaBox(`${strong(t('Form No'))} ${esc(opts.number)}`)}
    <div style="margin-top:28px;">
        ${button(siteUrl() + localePath(opts.locale, ''), t('Web Sitesini Ziyaret Et'))}
    </div>
    <p style="margin:24px 0 0; font-family:${FONT}; font-size:13px; line-height:20px; color:${THEME.muted};">
        ${esc(t('Bu e-postaya yanıt vermenize gerek yoktur.'))}
    </p>`
  return { subject: opts.subject, html: layout(opts.locale, body, opts.subject) }
}

/** mail/subscription-confirmation.blade.php */
export function subscriptionConfirmation(opts: { locale: Locale; email: string; createdAt: string; unsubscribeUrl: string }) {
  const t = (k: string) => translate(opts.locale, k)
  const subject = t('E-bülten aboneliğiniz onaylandı')
  const body = `${h1(subject)}
    <p style="margin:0 0 24px; font-family:${FONT}; font-size:14px; line-height:21px; color:${THEME.body};">
        ${esc(t('Abone olduğunuz için teşekkürler. Kampanya ve haberlerimizden artık ilk siz haberdar olacaksınız.'))}
    </p>
    ${metaBox(`${strong(opts.locale === 'tr' ? 'E-posta Adresiniz' : 'Email Address')} ${esc(opts.email)}
                &nbsp;&middot;&nbsp;
                ${strong(t('Tarih'))} ${esc(mailDate(opts.createdAt))}`)}
    <p style="margin:0 0 16px; font-family:${FONT}; font-size:13px; line-height:20px; color:${THEME.muted};">
        ${esc(t('Bu aboneliği siz oluşturmadıysanız ya da e-bültenlerimizi artık almak istemiyorsanız, aşağıdaki bağlantı ile aboneliğinizi dilediğiniz an sonlandırabilirsiniz.'))}
    </p>
    ${button(opts.unsubscribeUrl, t('Aboneliği Sonlandır'))}
    <p style="margin:16px 0 0; font-family:${FONT}; font-size:12px; line-height:18px; color:${THEME.muted};">
        ${esc(t('Buton çalışmazsa bu bağlantıyı tarayıcınıza yapıştırın:'))}<br>
        <a href="${esc(opts.unsubscribeUrl)}" style="color:${THEME.primary}; word-break:break-all;">${esc(opts.unsubscribeUrl)}</a>
    </p>
    <p style="margin:20px 0 0; font-family:${FONT}; font-size:13px; line-height:20px; color:${THEME.muted};">
        ${esc(t('Bu e-posta otomatik olarak gönderilmiştir, yanıtlamanıza gerek yoktur.'))}
    </p>`
  return { subject, html: layout(opts.locale, body, subject) }
}

export type Attachment = { filename: string; content: Buffer; contentType?: string }

/**
 * payload.sendEmail, never throwing: without an email adapter (local dev) Payload only logs the
 * mail, and a failing SMTP server must not fail the order or the form.
 */
export async function sendMail(
  payload: Payload,
  mail: { to: string | string[]; subject: string; html: string; attachments?: Attachment[]; replyTo?: string },
): Promise<boolean> {
  const to = (Array.isArray(mail.to) ? mail.to : [mail.to]).map((a) => a.trim()).filter(Boolean)
  if (to.length === 0) return false
  try {
    await payload.sendEmail({ to, subject: mail.subject, html: mail.html, attachments: mail.attachments, replyTo: mail.replyTo })
    return true
  } catch (error) {
    payload.logger.error({ err: error, msg: `Mail could not be sent: ${mail.subject}` })
    return false
  }
}
