import { revalidateTag } from 'next/cache'
import type { CollectionAfterChangeHook, CollectionAfterDeleteHook, GlobalAfterChangeHook } from 'payload'

import { SITE_TAG } from '@/lib/payload'

/** Any edit in the panel clears the public site's cache (src/lib/payload.ts), like the old response cache flush. */
const clear = () => {
  try {
    revalidateTag(SITE_TAG, 'max')
  } catch {
    // Outside a Next.js request (migration scripts) there is no cache to clear.
  }
}

export const revalidateAfterChange: CollectionAfterChangeHook = ({ doc }) => (clear(), doc)
export const revalidateAfterDelete: CollectionAfterDeleteHook = ({ doc }) => (clear(), doc)
export const revalidateGlobal: GlobalAfterChangeHook = ({ doc }) => (clear(), doc)
