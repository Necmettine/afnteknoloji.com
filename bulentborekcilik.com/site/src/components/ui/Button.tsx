/** The Filament Button field: `{ text, action, target, enabled }` (src/fields/button.ts). */
export type ButtonValue = { text?: string | null; action?: string | null; target?: string | null; enabled?: boolean | null } | null | undefined

/** Views showed a button only when it is enabled and has text. */
export const buttonVisible = (b: ButtonValue): b is NonNullable<ButtonValue> => Boolean(b && b.enabled !== false && b.text)

/** `action` may be empty, '#' or 'javascript:void(0);'; a block can pass the page it falls back to. */
export function buttonHref(b: ButtonValue, fallback?: string | null): string {
  const action = b?.action?.trim()
  if (!action || action === '#' || action.startsWith('javascript:')) return fallback || action || 'javascript:void(0);'
  return action
}
