/** A price the way the site shows it: Turkish digit grouping and the lira sign (1.634,00₺). */
export function formatPrice(amount: number | string | null | undefined): string {
  const n = Number(amount ?? 0)
  return (
    n
      .toFixed(2)
      .replace('.', ',')
      .replace(/\B(?=(\d{3})+(?!\d))/g, '.') + '₺'
  )
}

/** A weight with trailing zeros dropped and a decimal comma (1,5 / 2). */
export function formatWeight(weight: number | string | null | undefined): string {
  const n = Number(weight ?? 0)
  return n
    .toFixed(2)
    .replace(/\.?0+$/, '')
    .replace('.', ',')
}

/** E.164 (+905329293069) for tel: links; a Turkish number is assumed when no country code is given. */
export function phoneE164(number: string | null | undefined): string {
  if (!number) return ''
  let digits = number.replace(/[^\d+]/g, '')
  if (digits.startsWith('+')) return digits
  digits = digits.replace(/^0+/, '')
  return digits.length === 10 ? `+90${digits}` : digits
}

/**
 * The international display format libphonenumber printed on the old site (+90 532 929 30 69).
 * Short service numbers (44 44 164) are left as written.
 */
export function phoneDisplay(number: string | null | undefined): string {
  if (!number) return ''
  const e164 = phoneE164(number)
  const m = /^\+90(\d{3})(\d{3})(\d{2})(\d{2})$/.exec(e164)
  return m ? `+90 ${m[1]} ${m[2]} ${m[3]} ${m[4]}` : number
}

/** d.m.Y */
export function formatDate(value: string | Date | null | undefined): string {
  if (!value) return ''
  // Istanbul time, whatever zone the server runs in (Vercel is UTC).
  return new Intl.DateTimeFormat('tr-TR', { timeZone: 'Europe/Istanbul', day: '2-digit', month: '2-digit', year: 'numeric' }).format(new Date(value))
}
