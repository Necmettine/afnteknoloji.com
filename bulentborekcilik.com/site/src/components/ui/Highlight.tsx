import { Fragment, type ReactNode } from 'react'

/**
 * Plain strings in several blocks mark a highlight with **double stars** (not markdown bold).
 * Each block styles the starred part its own way, so it passes `render`.
 */
export function Highlight({ text, render }: { text?: string | null; render: (part: string, i: number) => ReactNode }) {
  if (!text) return null
  const parts = text.split(/\*\*(.+?)\*\*/g)
  return (
    <>
      {parts.map((part, i) => (i % 2 ? <Fragment key={i}>{render(part, i)}</Fragment> : <Fragment key={i}>{part}</Fragment>))}
    </>
  )
}

export const stripStars = (text?: string | null) => (text ?? '').replace(/\*\*/g, '')
