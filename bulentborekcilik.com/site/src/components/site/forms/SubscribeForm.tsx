'use client'

import { useState, type FormEvent } from 'react'

import { translator, type Locale } from '@/lib/i18n'

import type { Honeypot } from '@/components/forms/guard'

import { dispatchToast, fieldNames, type ToastDetail } from './shared'

type Errors = { email?: string; consent?: string }

/**
 * Port of livewire/form/subscribe.blade.php + app/Livewire/Form/Subscribe.php: the footer's
 * E-Bülten form. Posts to /api-site/subscribe, which validates and answers with the same field
 * errors and toast events (`form.success` / `form.error`) the Livewire component dispatched.
 */
export function SubscribeForm({ locale, honeypot }: { locale: Locale; honeypot: Honeypot }) {
  const t = translator(locale)
  const [email, setEmail] = useState('')
  const [consent, setConsent] = useState(false)
  const [errors, setErrors] = useState<Errors>({})
  const [busy, setBusy] = useState(false)

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (busy) return
    setBusy(true)
    try {
      const elements = event.currentTarget.elements
      const hp = (elements.namedItem(honeypot.nameField) as HTMLInputElement | null)?.value ?? ''
      const validFrom = (elements.namedItem('valid_from') as HTMLInputElement | null)?.value ?? ''
      const res = await fetch('/api-site/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, consent, locale, url: window.location.href, [honeypot.nameField]: hp, valid_from: validFrom }),
      })
      const json = (await res.json().catch(() => ({}))) as { errors?: Errors; toast?: ToastDetail & { type: 'success' | 'error' } }
      if (json.toast) dispatchToast(json.toast.type, json.toast)
      if (res.ok) {
        // Reset to the empty shape, as the component did after a successful subscription.
        setEmail('')
        setConsent(false)
        setErrors({})
      } else {
        setErrors(json.errors ?? {})
      }
    } catch {
      dispatchToast('error', { title: t('Bir hata oluştu'), message: '', closeLabel: t('Kapat'), duration: 5000 })
    } finally {
      setBusy(false)
    }
  }

  const [before, after] = t(':link okudum. Kabul Ediyorum.').split(':link')

  return (
    <div className="w-full">
      <form onSubmit={submit} action="#" method="post" className="w-full">
        {/* x-honeypot: the same two hidden inputs as every other form (src/components/forms/guard.ts). */}
        <div id={`${honeypot.nameField}_wrap`} style={{ display: 'none' }} aria-hidden="true">
          <input id={honeypot.nameField} name={honeypot.nameField} type="text" defaultValue="" autoComplete="nope" tabIndex={-1} />
          <input name="valid_from" type="text" defaultValue={honeypot.validFrom} autoComplete="off" tabIndex={-1} />
        </div>

        <div className="text-from-16 text-to-30 text-primary font-secondary italic tracking-[0.3px] pb-12">{t('E-Bülten')}</div>
        <div className="item group/item relative cursor-pointer w-full">
          <span className="group">
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={t('E-posta adresi...')}
              aria-label={fieldNames[locale].email}
              className="peer hover:border-secondary! focus:border-secondary! border border-white/10 rounded-full block h-60 w-full max-w-full appearance-none! pr-70 pl-20 text-white duration-500 outline-none! placeholder:text-white/65 focus:ring-0! max-md:h-50 max-sm:h-50"
              id="subscribe-email"
              type="email"
              name="email"
              required
            />
          </span>
          <button
            type="submit"
            aria-label={t('Abone Ol')}
            disabled={busy}
            className="gap-from-12 gap-to-20 bg-secondary size-45! max-md:size-38! rounded-full [box-shadow:1px_1px_0_0_#F27007] border-2 border-secondary group group absolute top-1/2 right-7 isolate flex w-full -translate-y-1/2 cursor-pointer items-center justify-center overflow-hidden duration-500 md:hover:bg-white"
          >
            <span className="icon-paper-plane size-45! max-md:size-38! bg-white flex-center relative z-2 text-from-16 text-to-20 font-medium text-primary duration-500" aria-hidden="true"></span>
          </button>
        </div>
        {errors.email && <p className="text-[13px] text-red-400 pt-2 px-20">{errors.email}</p>}
        <div className="item group/item form-el group/form group relative pb-10 pt-15 w-full">
          <div className="form-el flex h-full items-center gap-15">
            <input
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
              type="checkbox"
              id="subscribe-acceptance"
              className="peer absolute top-0 left-0 z-10 h-full w-full cursor-pointer opacity-0"
            />
            <div className="box before:bg-secondary relative size-20 shrink-0 rounded-full border border-solid border-white/30 bg-transparent duration-450 peer-checked:border-white before:absolute before:top-[50%] before:left-[50%] before:h-[50%] before:w-[50%] before:translate-x-[-50%] before:translate-y-[-50%] before:scale-0 before:rounded-full before:opacity-0 before:duration-450 peer-checked:before:scale-100! peer-checked:before:opacity-100!"></div>
            <label htmlFor="subscribe-acceptance" className="relative text-[14px] leading-[1.4] font-medium text-white/50">
              {before}
              <input
                className="trigger md:hover:text-second md:hover:text-secondary relative z-20 inline-block cursor-pointer font-semibold text-white duration-500"
                popoverTarget="gdpr"
                popoverTargetAction="show"
                type="button"
                value={t('Aydınlatma Metni')}
              />
              {after}
            </label>
          </div>
        </div>
        {errors.consent && <p className="text-[13px] text-red-400 px-20">{errors.consent}</p>}
      </form>
    </div>
  )
}
