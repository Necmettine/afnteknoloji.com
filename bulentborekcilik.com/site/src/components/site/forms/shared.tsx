import type { Locale } from '@/lib/i18n'

/** The detail the legacy toast stack (alpine-components/toast.js) reads from `form.success` / `form.error`. */
export type ToastDetail = { title: string; message: string; closeLabel?: string; duration?: number }

/** Livewire's `$this->dispatch('form.success'|'form.error', ...)`: a window event the toast stack listens to. */
export function dispatchToast(type: 'success' | 'error', detail: ToastDetail) {
  window.dispatchEvent(new CustomEvent(`form.${type}`, { detail }))
}

/** lang/<locale>/fields.php entries the forms name their fields with (`:attribute`). */
export const fieldNames: Record<Locale, Record<string, string>> = {
  tr: { name: 'Adınız Soyadınız', email: 'E-posta Adresiniz', phone: 'Telefon Numaranız', message: 'Mesajınız', gdpr: 'Gizlilik Metni' },
  en: { name: 'Full Name', email: 'Email Address', phone: 'Phone Number', message: 'Message', gdpr: 'Privacy Policy' },
}

/** lang/<locale>/validation.php messages the forms use. */
const rules: Record<Locale, Record<'required' | 'email' | 'accepted' | 'max', string>> = {
  tr: {
    required: ':Attribute mutlaka gereklidir.',
    email: ':Attribute mutlaka geçerli bir e-posta adresi olmalıdır.',
    accepted: ':Attribute kabul edilmelidir.',
    max: ':Attribute en fazla :max karakter olabilir.',
  },
  en: {
    required: 'The :attribute field is required.',
    email: 'The :attribute field must be a valid email address.',
    accepted: 'The :attribute field must be accepted.',
    max: 'The :attribute field must not be greater than :max characters.',
  },
}

/** Laravel's message: `:Attribute` is the attribute with its first letter upper-cased. */
export function validationMessage(locale: Locale, rule: keyof (typeof rules)['tr'], attribute: string, replace: Record<string, string | number> = {}) {
  let message = rules[locale][rule]
    .replace(':Attribute', attribute.charAt(0).toLocaleUpperCase(locale) + attribute.slice(1))
    .replace(':attribute', attribute)
  for (const [k, v] of Object.entries(replace)) message = message.replace(`:${k}`, String(v))
  return message
}

/** Laravel's `email` rule, loosely: something@something.tld */
export const isEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
