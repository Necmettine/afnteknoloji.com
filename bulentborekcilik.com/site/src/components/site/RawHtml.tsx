'use client'

import { useEffect, useRef } from 'react'

/**
 * Settings > Kodlar snippets (GA tag etc.). innerHTML would not run <script>s, so the markup is
 * parsed into a fragment, which does.
 */
export function RawHtml({ html, target = 'here' }: { html?: string | null; target?: 'here' | 'head' }) {
  const ref = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    if (!html) return
    const fragment = document.createRange().createContextualFragment(html)
    const nodes = Array.from(fragment.childNodes)
    if (target === 'head') document.head.append(fragment)
    else ref.current?.replaceWith(fragment)
    return () => nodes.forEach((n) => n.parentNode?.removeChild(n))
  }, [html, target])
  return target === 'head' ? null : <span ref={ref} hidden />
}
