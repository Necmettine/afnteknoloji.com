import { Fragment } from 'react'

/**
 * `data-animate="toggle once threshold:0.1" reveal="bottom"`: the reveal hook of the legacy GSAP
 * runtime. `reveal` has no dash, so TypeScript's JSX would reject it written out; spread this.
 * Client-safe (no server imports), unlike ./shared.
 */
export const reveal = { 'data-animate': 'toggle once threshold:0.1', reveal: 'bottom' } as Record<string, string>

/** str_pad($n, 2, '0', STR_PAD_LEFT) */
export const pad2 = (n: number) => String(n).padStart(2, '0')

/** Blade's filled(): not null, not an empty/blank string. */
export const filled = (v: unknown): boolean => v !== null && v !== undefined && !(typeof v === 'string' && v.trim() === '')

/** nl2br(e($text)) */
export function Nl2br({ text }: { text?: string | null }) {
  const lines = (text ?? '').split(/\r\n|\r|\n/)
  return (
    <>
      {lines.map((line, i) => (
        <Fragment key={i}>
          {i > 0 && <br />}
          {line}
        </Fragment>
      ))}
    </>
  )
}
