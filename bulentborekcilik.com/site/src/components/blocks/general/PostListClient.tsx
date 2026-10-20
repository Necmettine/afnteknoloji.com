'use client'

import { useMemo, useState } from 'react'

import type { MediaValue } from '@/components/ui/Media'

import { LoadMore } from './LoadMore'
import { PillSelect } from './PillSelect'
import { PostCard, type PostCardData } from './PostCard'
import { matches, useDebounced, useUrlState } from './listState'

const PER_PAGE = 8
const DEFAULT_SORT = 'published_at:desc'

export type ListPost = PostCardData & { publishedAt: string }

/** Port of resources/views/livewire/cms/post-list.blade.php: the filter bar, the card grid and "DAHA FAZLA". */
export function PostListClient({
  locale,
  posts,
  categories,
  sorts,
  fallbackMedia,
  labels,
}: {
  locale: string
  posts: ListPost[]
  categories: { id: number; slug: string; title: string }[]
  sorts: [string, string][]
  fallbackMedia: MediaValue
  labels: Record<'categories' | 'all' | 'sort' | 'search' | 'placeholder' | 'empty' | 'more', string>
}) {
  const [query, setQuery] = useUrlState({ category: '', sort: DEFAULT_SORT, q: '' })
  const [typed, setTyped] = useState<string | null>(null)
  const [perPage, setPerPage] = useState(PER_PAGE)
  const input = typed ?? query.q

  // updatedCategory / updatedSort / updatedSearch: a new filter starts from the first page again.
  const update = (key: 'category' | 'sort' | 'q', value: string) => {
    setQuery(key, value)
    setPerPage(PER_PAGE)
  }
  useDebounced(input, (v) => update('q', v))

  const activeCategory = categories.find((c) => c.slug === query.category) ?? null

  const filtered = useMemo(() => {
    // Only a listed sort is used; anything else falls back to the first (applySort()).
    const sort = sorts.some(([value]) => value === query.sort) ? query.sort : sorts[0][0]
    const [column, direction] = sort.split(':')
    const dir = direction === 'asc' ? 1 : -1
    return posts
      .filter((post) => !activeCategory || post.categoryIds.includes(activeCategory.id))
      .filter((post) => matches(post.title, query.q, locale))
      .sort((a, b) => {
        const primary = column === 'title' ? a.title.localeCompare(b.title, locale) : a.publishedAt.localeCompare(b.publishedAt)
        return primary * dir || b.id - a.id
      })
  }, [posts, activeCategory, query.q, query.sort, sorts, locale])

  const visible = filtered.slice(0, perPage)

  return (
    <div>
      <div className="blog-section relative py-from-17 py-to-35 bg-white">
        <div className="container max-sm:px-20">
          <div className="wrapper flex-between gap-from-15 gap-to-30 max-md:flex-col">
            <div className="flex min-w-0 items-center gap-from-12 gap-to-24 max-lg:grid max-lg:grid-cols-2 max-lg:w-full max-md:w-full max-sm:grid-cols-1">
              {categories.length > 0 && (
                <PillSelect
                  className="z-33"
                  label={labels.categories}
                  selected={activeCategory?.slug ?? ''}
                  options={[['', labels.all], ...categories.map((c): [string, string] => [c.slug, c.title])]}
                  onSelect={(v) => update('category', v)}
                />
              )}
              <PillSelect className="z-32" label={labels.sort} selected={query.sort} options={sorts} onSelect={(v) => update('sort', v)} />
            </div>
            <div className="flex items-center gap-15 max-lg:gap-8 max-md:w-full max-md:flex-col max-lg:w-full">
              <form onSubmit={(e) => e.preventDefault()} className="w-full" role="search">
                <div className="group relative w-full">
                  <button
                    type="submit"
                    className="icon-search text-from-16 text-to-18 flex-center absolute top-1/2 right-10 z-20 -translate-y-1/2 bg-primary rounded-full cursor-pointer text-white p-10 duration-500 -rotate-90"
                    aria-label={labels.search}
                  ></button>
                  <input
                    type="search"
                    value={input}
                    onChange={(e) => setTyped(e.target.value)}
                    aria-label={labels.placeholder}
                    placeholder={labels.placeholder}
                    className="relative h-60 max-md:h-50 max-lg:min-w-full w-full 2xl:min-w-400 rounded-full border border-black/10 bg-white pl-20 pr-55 text-[16px] font-semibold text-black duration-500 placeholder:text-[16px] placeholder:text-black/50 focus:border-primary max-sm:h-50 lg:max-w-280 md:max-w-240 md:hover:border-primary"
                  />
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>

      <div className="relative py-from-30 py-to-60 bg-secondary">
        <div className="container max-sm:px-20">
          {visible.length === 0 ? (
            <p className="py-from-20 py-to-45 text-center text-from-16 text-to-20 text-black/50">{labels.empty}</p>
          ) : (
            <div className="wrapper grid grid-cols-5 max-md:grid-cols-2 max-sm:grid-cols-1 gap-from-12 gap-to-20">
              {visible.map((post, i) => (
                <PostCard
                  key={post.id}
                  url={post.url}
                  title={post.title}
                  cover={post.cover}
                  category={post.category}
                  date={post.date}
                  wide={i % 4 === 0 || i % 4 === 3}
                  fallbackMedia={fallbackMedia}
                />
              ))}
            </div>
          )}

          {filtered.length > perPage && <LoadMore label={labels.more} size="text-from-14 text-to-20" onClick={() => setPerPage(perPage + PER_PAGE)} />}
        </div>
      </div>
    </div>
  )
}
