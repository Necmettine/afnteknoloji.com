import { createHmac, randomBytes, timingSafeEqual } from 'node:crypto'

/**
 * Server side spam and flood guards for the site's forms, in place of spatie/laravel-honeypot
 * (a hidden `my_name_<random>` field that must stay empty, and an encrypted `valid_from` time:
 * a form posted within a second of being drawn is a bot) and danharrin/livewire-rate-limiting.
 */

export type Honeypot = { nameField: string; validFrom: string }

const SECONDS = 1
const secret = () => process.env.PAYLOAD_SECRET || 'honeypot'
const sign = (value: string) => createHmac('sha256', secret()).update(value).digest('base64url')

/** The two hidden inputs, drawn with the form. */
export function honeypot(): Honeypot {
  const ts = String(Date.now())
  return {
    nameField: `my_name_${randomBytes(12).toString('base64url').replace(/[^a-zA-Z0-9]/g, '').slice(0, 16)}`,
    validFrom: Buffer.from(`${ts}.${sign(ts)}`).toString('base64url'),
  }
}

/** spatie's ProtectAgainstSpam: true when the post looks like a bot's. Like the old site, only in production. */
export function isSpam(fields: Record<string, unknown>): boolean {
  if (process.env.NODE_ENV !== 'production') return false
  const trap = Object.entries(fields).find(([k]) => k.startsWith('my_name_'))
  if (!trap || String(trap[1] ?? '') !== '') return true
  try {
    const [ts, mac] = Buffer.from(String(fields.valid_from ?? ''), 'base64url').toString().split('.')
    const expected = Buffer.from(sign(ts))
    const given = Buffer.from(mac ?? '')
    if (expected.length !== given.length || !timingSafeEqual(expected, given)) return true
    return Date.now() - Number(ts) < SECONDS * 1000
  } catch {
    return true
  }
}

const hits = new Map<string, number[]>()

/**
 * WithRateLimiting::rateLimit($max): at most `max` submits a minute per visitor and form.
 * Returns the seconds to wait when over the limit. Kept in memory: per server instance.
 */
export function rateLimit(key: string, max = 3, decaySeconds = 60): number | null {
  const now = Date.now()
  const window = (hits.get(key) ?? []).filter((t) => now - t < decaySeconds * 1000)
  if (window.length >= max) {
    hits.set(key, window)
    return Math.max(1, Math.ceil((window[0] + decaySeconds * 1000 - now) / 1000))
  }
  window.push(now)
  hits.set(key, window)
  if (hits.size > 5000) for (const [k, v] of hits) if (v.every((t) => now - t >= decaySeconds * 1000)) hits.delete(k)
  return null
}

/** The visitor's address as the proxy reports it. */
export function clientIp(request: Request): string | null {
  const fwd = request.headers.get('x-forwarded-for')
  return (fwd ? fwd.split(',')[0].trim() : null) || request.headers.get('x-real-ip') || null
}
