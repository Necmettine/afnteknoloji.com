import { randomInt } from 'node:crypto'
import { after } from 'next/server'

import { clientIp, isSpam, rateLimit } from '@/components/forms/guard'
import { countryOptions, districtOptions, fieldOptions, provinceOptions } from '@/components/forms/options'
import { FILE_EXTENSIONS, FILE_MAX_KB, isVisible, storedType, type FormField } from '@/components/forms/schema'
import { subscribe } from '@/components/forms/subscribe'
import { blank, isEmail, validationMessage } from '@/components/forms/validation'
import { translate, type Locale } from '@/lib/i18n'
import { formNotification, formThankYou, sendMail, type Attachment, type MailEntry } from '@/lib/mail'
import { getSettings, payload } from '@/lib/payload'
import type { Form, FormSubmission } from '@/payload-types'

export const dynamic = 'force-dynamic'

const MIME: Record<string, string[]> = {
  pdf: ['application/pdf'],
  jpg: ['image/jpeg'],
  jpeg: ['image/jpeg'],
  png: ['image/png'],
  webp: ['image/webp'],
  gif: ['image/gif'],
}

/** BB-XXXXXXXX: eight upper-case letters and digits, like the old submissions. */
function submissionNumber(): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'
  return 'BB-' + Array.from({ length: 8 }, () => chars[randomInt(chars.length)]).join('')
}

const labelOf = (f: FormField) => (f.label ?? f.key).replace('{link}', f.consent?.linkText ?? '')

/**
 * The form builder's submit: validate the visible fields, keep the files in `private-files`,
 * store a `form-submissions` doc with the old `entries` shape ({key, type, label, value, display}),
 * mail the form's recipients and (when enabled) thank the sender.
 */
export async function POST(request: Request) {
  const body = await request.formData().catch(() => null)
  if (!body) return Response.json({ errors: {} }, { status: 400 })
  const locale: Locale = body.get('locale') === 'en' ? 'en' : 'tr'
  const t = (k: string, r?: Record<string, string | number>) => translate(locale, k, r)
  const ip = clientIp(request)
  const p = await payload()

  const form = (await p.findByID({ collection: 'forms', id: Number(body.get('form')), locale, depth: 0, disableErrors: true })) as Form | null
  if (!form || form.isActive === false) return Response.json({ errors: {} }, { status: 404 })

  const wait = rateLimit(`form:${form.id}:${ip ?? 'unknown'}`, 3)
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
  const trap = Object.fromEntries([...body.entries()].filter(([k]) => k.startsWith('my_name_') || k === 'valid_from').map(([k, v]) => [k, String(v)]))
  if (isSpam(trap)) return Response.json({ ignored: true })

  let positions: string[] = []
  try {
    positions = (JSON.parse(String(body.get('positions') ?? '[]')) as unknown[]).map(String)
  } catch {
    positions = []
  }

  const fields = form.fields ?? []
  const values: Record<string, string | boolean> = {}
  for (const f of fields) {
    if (f.type === 'file') continue
    const raw = String(body.get(`data:${f.key}`) ?? '')
    values[f.key] = f.type === 'checkbox' ? raw === '1' || raw === 'true' : raw
  }
  const provinceKey = fields.find((f) => f.type === 'province')?.key
  const visible = fields.filter((f) =>
    isVisible(
      { showWhen: f.showWhen?.field ? { field: f.showWhen.field, operator: f.showWhen.operator === 'not_equals' ? 'not_equals' : 'equals', value: f.showWhen.value ?? '' } : null },
      values,
    ),
  )

  // validation
  const errors: Record<string, string> = {}
  const options = (f: FormField) =>
    f.type === 'district' ? (districtOptions(locale)[String(provinceKey ? values[provinceKey] : '')] ?? []) : fieldOptions(f, locale, positions)
  const uploads: Record<string, File> = {}

  for (const f of visible) {
    const attr = labelOf(f)
    const value = values[f.key]
    if (f.type === 'checkbox') {
      if (f.required && value !== true) errors[f.key] = validationMessage(locale, 'accepted', attr)
      continue
    }
    if (f.type === 'file') {
      const file = body.get(`file:${f.key}`)
      if (!(file instanceof File) || file.size === 0) {
        if (f.required) errors[f.key] = validationMessage(locale, 'required', attr)
        continue
      }
      const ext = file.name.split('.').pop()?.toLowerCase() ?? ''
      const typeOk = !file.type || (MIME[ext] ?? []).includes(file.type) || (ext !== 'pdf' && file.type.startsWith('image/'))
      if (!FILE_EXTENSIONS.includes(ext) || !typeOk) {
        errors[f.key] = validationMessage(locale, 'mimes', attr, { values: FILE_EXTENSIONS.join(', ') })
      } else if (file.size > FILE_MAX_KB * 1024) {
        errors[f.key] = validationMessage(locale, 'max.file', attr, { max: FILE_MAX_KB })
      } else uploads[f.key] = file
      continue
    }
    const text = String(value ?? '')
    if (blank(text)) {
      if (f.required) errors[f.key] = validationMessage(locale, 'required', attr)
      continue
    }
    if (f.type === 'email' && !isEmail(text)) errors[f.key] = validationMessage(locale, 'email', attr)
    else if (f.type === 'number' && Number.isNaN(Number(text))) errors[f.key] = validationMessage(locale, 'numeric', attr)
    else if (['select', 'country', 'province', 'district', 'position'].includes(f.type) && !options(f).some((o) => o.value === text)) {
      errors[f.key] = validationMessage(locale, 'in', attr)
    } else if (text.length > (f.type === 'textarea' ? 5000 : 255)) {
      errors[f.key] = validationMessage(locale, 'max.string', attr, { max: f.type === 'textarea' ? 5000 : 255 })
    }
  }
  if (Object.keys(errors).length) return Response.json({ errors }, { status: 422 })

  // files
  const fileIds: number[] = []
  const attachments: Attachment[] = []
  const fileEntries: Record<string, { media_id: number; name: string; size: number; mime: string }> = {}
  for (const [key, file] of Object.entries(uploads)) {
    const data = Buffer.from(await file.arrayBuffer())
    const doc = await p.create({
      collection: 'private-files',
      data: {},
      file: { data, mimetype: file.type, name: file.name, size: file.size },
      overrideAccess: true,
    })
    fileIds.push(doc.id)
    attachments.push({ filename: file.name, content: data, contentType: file.type })
    fileEntries[key] = { media_id: doc.id, name: file.name, size: file.size, mime: file.type }
  }

  // entries, in the form's order: only what was shown
  const display = (f: FormField, value: string) => {
    const list =
      f.type === 'country' ? countryOptions(locale) : f.type === 'province' ? provinceOptions(locale) : f.type === 'district' ? options(f) : fieldOptions(f, locale, positions)
    return list.find((o) => o.value === value)?.label ?? value
  }
  const entries: MailEntry[] = visible.map((f) => {
    const value = values[f.key]
    const base = { key: f.key, type: storedType(f.type), label: labelOf(f) }
    if (f.type === 'file') {
      const file = fileEntries[f.key]
      return { ...base, value: file ?? null, display: file?.name ?? '' }
    }
    if (f.type === 'checkbox') return { ...base, value: value === true, display: value === true ? t('Evet') : t('Hayır') }
    const text = String(value ?? '')
    if (blank(text)) return { ...base, value: null, display: '' }
    return { ...base, value: text, display: base.type === 'select' ? display(f, text) : text }
  })

  let submission: FormSubmission | null = null
  for (let attempt = 0; attempt < 5 && !submission; attempt++) {
    try {
      submission = (await p.create({
        collection: 'form-submissions',
        overrideAccess: true,
        data: {
          number: submissionNumber(),
          form: form.id,
          formName: form.name,
          status: 'new',
          entries,
          files: fileIds,
          locale,
          url: String(body.get('url') ?? '') || null,
          ip,
          userAgent: request.headers.get('user-agent'),
        },
      })) as FormSubmission
    } catch (error) {
      // a clashing number (unique): draw another
      if (attempt === 4) throw error
    }
  }
  const saved = submission!

  after(async () => {
    const settings = await getSettings('tr')
    const recipients = form.notify?.length ? form.notify : (settings.email?.forms ?? [])
    if (recipients.length) {
      const mail = formNotification({
        locale: 'tr',
        subject: form.notifySubject || form.name,
        formName: form.name,
        number: saved.number ?? '',
        createdAt: saved.createdAt,
        entries,
        submissionId: saved.id,
      })
      const replyTo = entries.find((e) => e.type === 'email' && typeof e.value === 'string')?.value as string | undefined
      await sendMail(p, { to: recipients, ...mail, attachments, replyTo })
    }

    const email = entries.find((e) => e.type === 'email' && typeof e.value === 'string' && isEmail(e.value))?.value as string | undefined
    if (email && form.thankYou?.enabled) {
      const mail = formThankYou({
        locale,
        subject: form.thankYou?.subject || form.success?.title || form.name,
        message: form.thankYou?.message || form.success?.message || '',
        number: saved.number ?? '',
      })
      await sendMail(p, { to: email, ...mail })
    }

    // App\Listeners\SubscribeFromSubmission: a ticked `consent` box is the newsletter opt-in.
    if (email && entries.find((e) => e.key === 'consent')?.value === true) {
      const phone = entries.find((e) => e.key === 'phone')?.value
      await subscribe(p, email, { locale, url: saved.url, ip, phone: typeof phone === 'string' ? phone : null })
    }
  })

  return Response.json({ number: saved.number })
}
