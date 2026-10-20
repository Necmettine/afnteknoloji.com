'use client'

import { Fragment, useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'

import type { Locale } from '@/lib/i18n'

import type { Honeypot } from './guard'
import { FILE_EXTENSIONS, FILE_MAX_KB, isSelect, isVisible, sections, type ClientField, type Option } from './schema'
import { Acceptance, FieldError, Notice, NoticeTrigger, SearchableSelect, TextArea, TextInput, variantKey, type FieldVariant } from './ui'

export type FormStrings = {
  submit: string
  successTitle: string
  successMessage: string
  close: string
  search: string
  noResults: string
  /** "Önce :field seçiniz" */
  chooseFirst: string
  uploading: string
  /** "Maximum :size" */
  maximum: string
  tooMany: string
}

type Props = {
  formId: number
  formKey: string
  locale: Locale
  variant: FieldVariant
  fields: ClientField[]
  /** province value -> districts, when the form has a district field */
  districts: Record<string, Option[]>
  positions: string[]
  initial: Record<string, string>
  honeypot: Honeypot
  strings: FormStrings
}

type Values = Record<string, string | boolean>

const GAP: Record<string, string> = {
  light: 'gap-16',
  contact: 'gap-12',
  outline: 'gap-20 max-md:gap-15',
  dark: 'gap-from-15 gap-to-20',
}

/** The submit button per variant, as the live site printed it. */
const BUTTON: Record<string, { field: string; button: string; inner: string; label: string; hover: string; hoverLabel: string; ariaHidden: boolean }> = {
  light: {
    field: 'button-field w-fit h-full max-sm:justify-start',
    button: 'bg-primary border-2 border-white md:hover:border-primary [box-shadow:2px_2px_0_0_#FFF] z-10 w-full rounded-full',
    inner: 'rounded-full h-55',
    label: 'text-white',
    hover: 'rounded-full transform bg-white',
    hoverLabel: 'text-primary',
    ariaHidden: false,
  },
  contact: {
    field: 'button-field size-full max-sm:justify-start',
    button: 'bg-[#1E1E1E] border-2 border-primary [box-shadow:2px_2px_0_0_#F27007] z-10 w-full rounded-full',
    inner: 'rounded-full h-53',
    label: 'text-white',
    hover: 'rounded-full transform bg-primary',
    hoverLabel: 'text-white',
    ariaHidden: true,
  },
  dark: {
    field: 'button-field size-full max-sm:justify-start',
    button: 'bg-black border-2 border-primary [box-shadow:2px_2px_0_0_#F27007] z-10 w-full rounded-full',
    inner: 'rounded-full h-55',
    label: 'text-white',
    hover: 'rounded-full transform bg-primary',
    hoverLabel: 'text-white',
    ariaHidden: true,
  },
  outline: {
    field: 'button-field group/b flex size-full items-center justify-end max-sm:justify-start',
    button: 'bg-white border-2 border-primary [box-shadow:2px_2px_0_0_#F27007] z-10 w-full max-w-310 rounded-[15px]',
    inner: 'rounded-[15px] h-55',
    label: 'text-primary',
    hover: 'rounded-full transform bg-primary',
    hoverLabel: 'text-white',
    ariaHidden: false,
  },
}

function initialValues(fields: ClientField[], initial: Record<string, string>): Values {
  return Object.fromEntries(fields.filter((f) => f.type !== 'file').map((f) => [f.key, f.type === 'checkbox' ? false : (initial[f.key] ?? '')]))
}

/**
 * The form builder's Livewire form (pentasoft/filament-form-builder's `form-builder` component),
 * drawn with the x-ui.form.* markup the live site printed: the honeypot, the sections and columns,
 * every field type, the consent notices and the submit button per variant. Submits to
 * /api-site/form and answers with the `form.success` / `form.error` toasts.
 */
export function FormClient({ formId, formKey, locale, variant, fields, districts, positions, initial, honeypot, strings: s }: Props) {
  const v = variantKey(variant)
  const uid = `fb-${formKey}`
  const [values, setValues] = useState<Values>(() => initialValues(fields, initial))
  const [files, setFiles] = useState<Record<string, File | null>>({})
  const [fileReset, setFileReset] = useState(0)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [submitting, setSubmitting] = useState(false)
  const formRef = useRef<HTMLFormElement>(null)

  const provinceField = fields.find((f) => f.type === 'province')
  const set = (key: string, value: string | boolean) =>
    setValues((current) => {
      const next = { ...current, [key]: value }
      // A district belongs to its province: choosing another province empties it.
      if (provinceField && key === provinceField.key) for (const f of fields) if (f.type === 'district') next[f.key] = ''
      return next
    })

  // Livewire listener `form-builder:fill` ({ key, value }): career's position cards fill the select.
  useEffect(() => {
    const onFill = (event: Event) => {
      const detail = (event as CustomEvent<{ key?: string; value?: string }>).detail
      if (detail?.key && fields.some((f) => f.key === detail.key)) set(detail.key, String(detail.value ?? ''))
    }
    window.addEventListener('form-builder:fill', onFill)
    return () => window.removeEventListener('form-builder:fill', onFill)
  })

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    if (submitting) return
    setSubmitting(true)
    try {
      const posted = new FormData(formRef.current!)
      const body = new FormData()
      body.set('form', String(formId))
      body.set('locale', locale)
      body.set('url', window.location.href)
      body.set('positions', JSON.stringify(positions))
      body.set(honeypot.nameField, String(posted.get(honeypot.nameField) ?? ''))
      body.set('valid_from', String(posted.get('valid_from') ?? ''))
      for (const f of fields) {
        if (f.type === 'file') {
          const file = files[f.key]
          if (file) body.set(`file:${f.key}`, file)
        } else body.set(`data:${f.key}`, typeof values[f.key] === 'boolean' ? (values[f.key] ? '1' : '0') : String(values[f.key] ?? ''))
      }
      const res = await fetch('/api-site/form', { method: 'POST', body })
      const result = await res.json().catch(() => ({}))
      if (res.status === 422) {
        setErrors(result.errors ?? {})
        return
      }
      if (!res.ok) {
        window.dispatchEvent(new CustomEvent('form.error', { detail: result.toast ?? { title: res.status === 429 ? s.tooMany : undefined, closeLabel: s.close } }))
        return
      }
      setErrors({})
      if (result.ignored) return
      setValues(initialValues(fields, initial))
      setFiles({})
      setFileReset((n) => n + 1)
      window.dispatchEvent(new CustomEvent('form.success', { detail: { title: s.successTitle, message: s.successMessage, closeLabel: s.close } }))
    } catch {
      window.dispatchEvent(new CustomEvent('form.error', { detail: { closeLabel: s.close } }))
    } finally {
      setSubmitting(false)
    }
  }

  const renderField = (f: ClientField): ReactNode => {
    const id = `${uid}-${f.key}`
    const name = `data.${f.key}`
    const error = errors[f.key]
    const value = values[f.key]

    if (f.type === 'checkbox') {
      const [before, after] = f.label.includes('{link}') ? f.label.split('{link}') : [f.label, null]
      const noticeId = `${id}-notice`
      return (
        <>
          <Acceptance id={id} name={name} required={f.required} variant={variant} checked={value === true} onChange={(c) => set(f.key, c)} error={error}>
            {before}
            {after !== null ? (
              <>
                {f.consent?.html ? <NoticeTrigger target={noticeId} value={f.consent.linkText} variant={variant} /> : f.consent?.linkText}
                {after}
              </>
            ) : null}
          </Acceptance>
          {f.consent?.html ? <Notice id={noticeId} html={f.consent.html} closeLabel={s.close} /> : null}
        </>
      )
    }

    if (f.type === 'file') {
      const file = files[f.key]
      return (
        <div className="form-el group/form relative">
          <div className="file-field relative h-full cursor-pointer">
            <input
              key={fileReset}
              type="file"
              id={id}
              accept={FILE_EXTENSIONS.map((x) => `.${x}`).join(',')}
              aria-label={f.label}
              onChange={(e) => setFiles((current) => ({ ...current, [f.key]: e.target.files?.[0] ?? null }))}
              className={`${f.key}-file file-with-name absolute top-0 left-0 z-20 h-full w-full cursor-pointer opacity-0`}
            />
            <div className="file-box h-full">
              <div className="content border-black/40 md:group-hover/form:border-primary flex h-150 flex-col justify-center gap-10 rounded-lg border border-dashed p-30 duration-500">
                <div className="text-field flex items-center justify-center gap-10">
                  <p className="file-chosen text-[16px] font-medium text-black">{file?.name || f.placeholder || f.label}</p>
                  <img className="size-20 object-contain object-center" src="/assets/image/cloud.png" alt="" />
                </div>
                <div className="text-center text-[15px] text-black font-light">
                  {f.help || `${s.maximum.replace(':size', `${FILE_MAX_KB / 1024} MB`)} ${FILE_EXTENSIONS.map((x) => `.${x}`).join(' ')}`}
                </div>
                {/* wire:loading: always in the markup, shown while the file uploads */}
                <p className="text-center text-[13px] text-black/50" style={submitting && file ? undefined : { display: 'none' }}>
                  {s.uploading}
                </p>
              </div>
            </div>
          </div>
          <FieldError message={error} />
        </div>
      )
    }

    if (isSelect(f.type)) {
      let options = f.options
      let placeholder = f.placeholder
      let disabled = false
      if (f.type === 'district') {
        const province = provinceField ? String(values[provinceField.key] ?? '') : ''
        options = districts[province] ?? []
        if (!province) {
          placeholder = s.chooseFirst.replace(':field', provinceField?.label ?? '')
          disabled = true
        }
      }
      return (
        <SearchableSelect
          key={f.type === 'district' ? `district-${provinceField ? String(values[provinceField.key]) : ''}` : undefined}
          id={id}
          name={name}
          label={f.label}
          placeholder={placeholder}
          required={f.required}
          variant={variant}
          options={options}
          disabled={disabled}
          searchPlaceholder={s.search}
          emptyText={s.noResults}
          value={String(value ?? '')}
          onChange={(next) => set(f.key, next)}
          error={error}
        />
      )
    }

    if (f.type === 'textarea') {
      return (
        <TextArea id={id} name={name} label={f.label} placeholder={f.placeholder} required={f.required} variant={variant} value={String(value ?? '')} onChange={(next) => set(f.key, next)} error={error} />
      )
    }

    const type = f.type === 'phone' ? 'tel' : f.type === 'email' ? 'email' : f.type === 'number' ? 'number' : 'text'
    return (
      <TextInput id={id} name={name} type={type} label={f.label} placeholder={f.placeholder} required={f.required} variant={variant} value={String(value ?? '')} onChange={(next) => set(f.key, next)} error={error} />
    )
  }

  const gap = GAP[v]
  const b = BUTTON[v]
  const buttonClass = `relative block cursor-pointer group/button ${b.button} max-md:px-20 overflow-hidden isolate gap-from-12 gap-to-24 max-md:w-fit`
  const button = (
    <div className="item group/item send-button relative z-2 w-full">
      <div className={b.field}>
        <button type="submit" disabled={submitting} className={buttonClass}>
          <div className={`flex-center gap-from-14 gap-to-26 ${b.inner} max-md:h-50 max-sm:h-45 px-20 transform transition-all duration-350 ease-gsap-power2-in-out md:group-hover/button:-translate-y-full`}>
            <span className={`text-from-14 text-to-20 ${b.label} font-medium md:group-hover/button:-translate-y-full delay-200 duration-200`}>{s.submit}</span>
          </div>
          <div
            className={`absolute inset-0 flex-center gap-from-14 gap-to-26 ${b.hover} translate-y-[120%] max-md:hidden transition-all md:group-hover/button:ease-gsap-power2-in-out duration-350 group-hover/button:translate-y-0`}
            aria-hidden={b.ariaHidden ? 'true' : undefined}
          >
            <span className={`text-from-14 text-to-20 ${b.hoverLabel} font-medium translate-y-[120%] md:group-hover/button:translate-y-0 delay-200 duration-200`}>{s.submit}</span>
          </div>
        </button>
      </div>
    </div>
  )

  return (
    <div className="fb-form w-full" data-form={formKey}>
      <form ref={formRef} onSubmit={submit} action="#" method="post" className="w-full" noValidate>
        <div id={`${honeypot.nameField}_wrap`} style={{ display: 'none' }} aria-hidden="true">
          <input id={honeypot.nameField} name={honeypot.nameField} type="text" defaultValue="" autoComplete="nope" tabIndex={-1} />
          <input name="valid_from" type="text" defaultValue={honeypot.validFrom} autoComplete="off" tabIndex={-1} />
        </div>
        <div className={`flex flex-col ${gap}`}>
          {sections(fields).map((section, i) => (
            <fieldset key={i} className={section.half ? `grid grid-cols-2 max-sm:grid-cols-1 ${gap}` : `grid grid-cols-1 ${gap}`}>
              {section.columns.map((column, c) => (
                <div key={c} className={`flex flex-col ${gap} col-span-1`}>
                  {column.map((f) => (
                    <div key={f.key} style={isVisible(f, values) ? undefined : { display: 'none' }}>
                      {renderField(f)}
                    </div>
                  ))}
                </div>
              ))}
            </fieldset>
          ))}
          {v === 'outline' ? <div className="flex justify-end max-sm:justify-start">{button}</div> : <Fragment>{button}</Fragment>}
        </div>
      </form>
    </div>
  )
}
