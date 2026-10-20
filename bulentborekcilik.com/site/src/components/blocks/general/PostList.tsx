import { payload } from '@/lib/payload'
import type { Category, Post } from '@/payload-types'

import type { BlockProps } from '../types'
import { PostListClient, type ListPost } from './PostListClient'
import { postCard, publishedWhere } from './posts'
import { reveal } from './shared'

/** PostList::SORTS: `column:direction` => label. */
const SORTS: [string, string][] = [
  ['published_at:desc', 'En Yeni'],
  ['published_at:asc', 'En Eski'],
  ['title:asc', 'A-Z'],
  ['title:desc', 'Z-A'],
]

/**
 * Port of components/page-blocks/general/post-list.blade.php + the Livewire cms.post-list
 * (app/Livewire/Cms/PostList.php). The server loads every published post once; the client part
 * filters, sorts, searches and pages them ("DAHA FAZLA", 8 at a time) with the same ?category=,
 * ?sort= and ?q= parameters.
 */
export async function PostList({ ctx }: BlockProps<'generalPostList'>) {
  const { locale, t } = ctx
  const p = await payload()
  const [categoryRes, postRes] = await Promise.all([
    p.find({ collection: 'categories', locale, where: { type: { equals: 'post' } }, sort: '_order', pagination: false, depth: 0 }),
    p.find({ collection: 'posts', locale, where: publishedWhere(), sort: '-publishedAt', pagination: false, depth: 1 }),
  ])
  const posts: ListPost[] = (postRes.docs as Post[]).map((post) => ({ ...postCard(post, locale), publishedAt: post.publishedAt ?? '' }))
  const categories = (categoryRes.docs as Category[]).map((c) => ({ id: c.id, slug: c.slug ?? String(c.id), title: c.title }))

  // One section, so the hero's scroll button (main > section:nth-of-type(2)) lands on it.
  return (
    <section className="relative">
      <div {...reveal}>
        <PostListClient
          locale={locale}
          posts={posts}
          categories={categories}
          sorts={SORTS.map(([value, label]): [string, string] => [value, t(label)])}
          fallbackMedia={ctx.settings.general?.defaultImage ?? null}
          labels={{
            categories: t('Kategoriler'),
            all: t('Tümü'),
            sort: t('Sıralama'),
            search: t('Ara'),
            placeholder: t('Konular arasında arama yap...'),
            empty: t('Haber bulunamadı.'),
            more: t('DAHA FAZLA'),
          }}
        />
      </div>
    </section>
  )
}
