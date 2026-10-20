import { richTextHtml } from '@/components/ui/RichText'
import { translator, type Locale } from '@/lib/i18n'
import { payload } from '@/lib/payload'
import type { Form } from '@/payload-types'

import { FormClient, type FormStrings } from './FormClient'
import { honeypot } from './guard'
import { districtOptions, fieldOptions } from './options'
import type { ClientField } from './schema'
import type { FieldVariant } from './ui'

type Props = {
  /** A populated form, its id, or its key (the footer's `contact_footer`). */
  form: Form | number | string | null | undefined
  locale: Locale
  /** `default` is the field components' own default (the light look); the footer form uses `dark`. */
  variant: 'light' | 'outline' | 'contact' | 'default' | 'dark'
  /** career.positions passes its position titles for the `position` select. */
  context?: { positions?: string[] }
  /** Initial values by field key (franchising starts with country = 'tr'). */
  initial?: Record<string, string>
}

async function loadForm(form: Props['form'], locale: Locale): Promise<Form | null> {
  if (form && typeof form === 'object') return form
  if (form == null || form === '') return null
  const p = await payload()
  if (typeof form === 'number' || /^\d+$/.test(form)) {
    return (await p.findByID({ collection: 'forms', id: Number(form), locale, depth: 0, disableErrors: true })) as Form | null
  }
  const res = await p.find({ collection: 'forms', where: { key: { equals: form } }, locale, depth: 0, limit: 1 })
  return (res.docs[0] as Form | undefined) ?? null
}

/**
 * `<livewire:form-builder :form variant :context :values />` (pentasoft/filament-form-builder,
 * whose views are not in the source; the markup is the live site's). Loads the form, turns its
 * fields into what the client form draws, and hands over the honeypot.
 */
export async function SiteForm({ form, locale, variant, context, initial }: Props) {
  const doc = await loadForm(form, locale)
  if (!doc || doc.isActive === false) return null
  const t = translator(locale)

  const fields: ClientField[] = (doc.fields ?? []).map((f) => {
    const html = f.type === 'checkbox' ? richTextHtml(f.consent?.content) : ''
    return {
      key: f.key,
      type: f.type,
      width: f.width === 'half' ? 'half' : 'full',
      required: Boolean(f.required),
      label: f.label ?? '',
      // The package fell back to the label when an editor left the placeholder empty.
      placeholder: f.placeholder || f.label || null,
      help: f.help ?? null,
      options: fieldOptions(f, locale, context?.positions ?? []),
      consent: f.type === 'checkbox' && (f.consent?.linkText || html) ? { linkText: f.consent?.linkText ?? '', html } : null,
      showWhen: f.showWhen?.field ? { field: f.showWhen.field, operator: f.showWhen.operator === 'not_equals' ? 'not_equals' : 'equals', value: f.showWhen.value ?? '' } : null,
    }
  })

  const strings: FormStrings = {
    submit: doc.submitLabel || t('Gönder'),
    successTitle: doc.success?.title || t('Teşekkürler!'),
    successMessage: doc.success?.message || '',
    close: t('Kapat'),
    search: t('Ara'),
    noResults: t('Sonuç bulunamadı.'),
    chooseFirst: t('Önce :field seçiniz'),
    uploading: t('Yükleniyor…'),
    maximum: t('Maximum :size'),
    tooMany: t('Çok fazla istek'),
  }

  return (
    <FormClient
      formId={doc.id}
      formKey={doc.key}
      locale={locale}
      variant={variant as FieldVariant}
      fields={fields}
      districts={fields.some((f) => f.type === 'district') ? districtOptions(locale) : {}}
      positions={context?.positions ?? []}
      initial={initial ?? {}}
      honeypot={honeypot()}
      strings={strings}
    />
  )
}
