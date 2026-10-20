'use client'

import { useEffect } from 'react'

/** Starts the old site's front-end runtime (src/legacy/entry.js) once the page has hydrated. */
export function LegacyRuntime() {
  useEffect(() => {
    import('@/legacy/entry.js')
  }, [])
  return null
}
