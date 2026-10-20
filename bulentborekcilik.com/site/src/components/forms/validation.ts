import type { Locale } from '@/lib/i18n'

/**
 * The validation messages the old forms printed (lang/{tr,en}/validation.php) and the field
 * names they used (lang/{tr,en}/fields.php), for the rules the checkout and the form builder used.
 */
const MESSAGES: Record<Locale, Record<string, string>> = {
  tr: {
    required: ':Attribute mutlaka gereklidir.',
    accepted: ':Attribute kabul edilmelidir.',
    email: ':Attribute mutlaka geçerli bir e-posta adresi olmalıdır.',
    in: 'Seçili :attribute geçersiz.',
    numeric: ':Attribute mutlaka bir sayı olmalıdır.',
    'max.string': ':Attribute en fazla :max karakter olabilir.',
    'max.file': ':Attribute en fazla :max kilobayt olabilir.',
    mimes: ':Attribute mutlaka :values biçiminde bir dosya olmalıdır.',
    uploaded: ':Attribute yüklemesi başarısız.',
  },
  en: {
    required: 'The :attribute field is required.',
    accepted: 'The :attribute field must be accepted.',
    email: 'The :attribute field must be a valid email address.',
    in: 'The selected :attribute is invalid.',
    numeric: 'The :attribute field must be a number.',
    'max.string': 'The :attribute field must not be greater than :max characters.',
    'max.file': 'The :attribute field must not be greater than :max kilobytes.',
    mimes: 'The :attribute field must be a file of type: :values.',
    uploaded: 'The :attribute failed to upload.',
  },
}

export const FIELD_NAMES: Record<Locale, Record<string, string>> = {
  tr: {
    name: 'Adınız Soyadınız',
    email: 'E-posta Adresiniz',
    phone: 'Telefon Numaranız',
    subject: 'Konu',
    message: 'Mesajınız',
    profession: 'Meslek',
    country: 'Ülke',
    province: 'İl',
    district: 'İlçe',
    city: 'Şehir',
    birth_place: 'Doğum Yeri',
    position: 'Başvurulan Pozisyon',
    cv: 'CV',
    address: 'Adres',
    dealer: 'Bayi',
    company: 'Şirket İsmi',
    gdpr: 'Gizlilik Metni',
    consent: 'Kampanya Bilgilendirme İzni',
  },
  en: {
    name: 'Full Name',
    email: 'Email Address',
    phone: 'Phone Number',
    subject: 'Subject',
    message: 'Message',
    profession: 'Profession',
    country: 'Country',
    province: 'Province',
    district: 'District',
    city: 'City',
    birth_place: 'Place of Birth',
    position: 'Applied Position',
    cv: 'CV',
    address: 'Address',
    dealer: 'Dealer',
    company: 'Company Name',
    gdpr: 'Privacy Policy',
    consent: 'Campaign Information Consent',
  },
}

/** __('fields.x') */
export const fieldName = (locale: Locale, key: string) => FIELD_NAMES[locale][key] ?? key

const ucfirst = (s: string) => (s ? s.charAt(0).toLocaleUpperCase('tr') + s.slice(1) : s)

/** A Laravel validation message with :attribute / :Attribute and the rule's own placeholders. */
export function validationMessage(locale: Locale, rule: string, attribute: string, replace: Record<string, string | number> = {}) {
  let line = MESSAGES[locale][rule] ?? rule
  line = line.replaceAll(':Attribute', ucfirst(attribute)).replaceAll(':attribute', attribute)
  for (const [k, v] of Object.entries(replace)) line = line.replaceAll(`:${k}`, String(v))
  return line
}

/** PHP's FILTER_VALIDATE_EMAIL is stricter than this; it is the shape check Laravel's `email` rule does by default (RFC). */
export const isEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)

/** Laravel's `filled`/`blank` for posted strings. */
export const blank = (value: unknown) => value == null || (typeof value === 'string' && value.trim() === '')
