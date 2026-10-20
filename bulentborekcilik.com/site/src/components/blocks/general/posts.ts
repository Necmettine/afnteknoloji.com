import { isMediaDoc } from '@/components/ui/Media'
import { formatDate } from '@/lib/format'
import type { Locale } from '@/lib/i18n'
import { postUrl } from '@/lib/payload'
import type { Category, Post } from '@/payload-types'
import type { Where } from 'payload'

import type { PostCardData } from './PostCard'

/** Post::published(): a published version whose publish date has come. */
export const publishedWhere = (): Where => ({
  and: [{ _status: { equals: 'published' } }, { publishedAt: { less_than_equal: new Date().toISOString() } }],
})

/** The card fields the old views read off a Post model (url, d.m.Y date, first category). */
export function postCard(post: Post, locale: Locale): PostCardData {
  const categories = (post.categories ?? []).filter((c): c is Category => typeof c === 'object' && c !== null)
  const cover = post.cover
  return {
    id: post.id,
    url: postUrl(locale, post.slug ?? ''),
    title: post.title,
    // Only what the card needs travels to the client list.
    cover: isMediaDoc(cover) ? { ...cover, folder: null } : null,
    category: categories[0]?.title ?? null,
    date: post.publishedAt ? formatDate(post.publishedAt) : null,
    categoryIds: categories.map((c) => c.id),
  }
}
