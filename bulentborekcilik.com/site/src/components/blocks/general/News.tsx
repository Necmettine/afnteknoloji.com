import { buttonVisible } from '@/components/ui/Button'
import { pageUrlByPlaceholder, payload } from '@/lib/payload'
import type { Category, Post } from '@/payload-types'

import type { BlockProps } from '../types'
import { PostCard } from './PostCard'
import { postCard, publishedWhere } from './posts'
import { filled, reveal } from './shared'

const LIMIT = 4

const PILL_CLASS =
  'relative block cursor-pointer max-md:w-auto max-md:shrink-0 group/button border-2 border-black/10 md:hover:border-primary [&.active]:border-primary z-10 w-fit duration-500 rounded-full max-md:px-20 overflow-hidden isolate gap-from-12 gap-to-24'

/** The prototype's pills have no behaviour of their own; they show the cards of one category. (The old view's pushed script.) */
const FILTER_SCRIPT = `
document.querySelectorAll('[data-home-news]').forEach((section) => {
  if (section.dataset.newsBound) return
  section.dataset.newsBound = '1'
  const pills = section.querySelectorAll('[data-news-filter]')
  const cards = section.querySelectorAll('[data-news-categories]')

  pills.forEach((pill) => {
    pill.addEventListener('click', () => {
      const value = pill.dataset.newsFilter

      pills.forEach((other) => other.classList.toggle('active', other === pill))
      cards.forEach((card) => {
        card.hidden = value !== 'all' && !card.dataset.newsCategories.split(',').includes(value)
      })
    })
  })
})
`

/** Port of components/page-blocks/general/news.blade.php (hero-modul-7) + NewsBlock::renderData(). */
export async function News({ block, ctx }: BlockProps<'generalNews'>) {
  const { locale, t } = ctx
  const p = await payload()
  const [categoryRes, postRes, newsUrl] = await Promise.all([
    p.find({ collection: 'categories', locale, where: { type: { equals: 'post' } }, sort: 'id', limit: 0, depth: 0, pagination: false }),
    p.find({ collection: 'posts', locale, where: publishedWhere(), sort: '-publishedAt', limit: LIMIT, depth: 1 }),
    pageUrlByPlaceholder('news', locale),
  ])
  const categories = (categoryRes.docs as Category[]).map((c) => ({ id: c.id as number | null, title: c.title }))
  const posts = (postRes.docs as Post[]).map((post) => postCard(post, locale))
  if (!posts.length) return null

  const button = block.button
  const buttonUrl = (button?.action || '') || newsUrl || 'javascript:void(0);'
  const fallback = ctx.settings.general?.defaultImage

  return (
    <>
      <section data-home-news="" className="relative py-from-20 py-to-60 bg-secondary">
        <div className="container max-sm:px-20">
          <div {...reveal} className="wrapper flex-between gap-from-15 gap-to-30 pb-from-15 pb-to-30 max-md:block">
            <h2 className="text-from-18 text-to-32 text-[#231F20] [&_strong]:font-bold">
              {block.title} {filled(block.title_highlight) && <strong>{block.title_highlight}</strong>}
            </h2>
            {categories.length > 0 && (
              <div className="flex items-center gap-10 max-md:pt-15 max-md:shrink-0 max-md:w-auto max-md:overflow-x-auto">
                {[{ id: null, title: t('Hepsi') }, ...categories].map((category, i) => (
                  <button key={category.id ?? 'all'} type="button" data-news-filter={category.id ?? 'all'} className={`${PILL_CLASS} ${i === 0 ? 'active' : ''}`}>
                    <div
                      className={`flex-center gap-from-14 gap-to-26 rounded-full h-55 max-md:h-42 max-sm:h-40 md:px-20 transform transition-all duration-350 ease-gsap-power2-in-out md:group-hover/button:-translate-y-full group-[&.active]/button:-translate-y-full ${i === 0 ? 'max-md:translate-y-0' : ''}`}
                    >
                      <span className="text-from-14 text-to-18 text-black font-medium md:group-hover/button:-translate-y-full group-[&.active]/button:-translate-y-full delay-200 duration-200">{category.title}</span>
                    </div>
                    <div
                      className="absolute inset-0 flex-center gap-from-14 gap-to-26 rounded-full transform bg-primary translate-y-[120%] transition-all md:group-hover/button:ease-gsap-power2-in-out duration-350 md:group-hover/button:translate-y-0 group-[&.active]/button:translate-y-0"
                      aria-hidden="true"
                    >
                      <span className="text-from-14 text-to-18 text-white font-medium translate-y-[120%] md:group-hover/button:translate-y-0 group-[&.active]/button:translate-y-0 delay-200 duration-200">{category.title}</span>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
          <div {...reveal} className="wrapper grid grid-cols-5 max-md:grid-cols-2 max-sm:grid-cols-1 gap-from-12 gap-to-20">
            {posts.map((post, i) => (
              // Wide, narrow, narrow, wide: the prototype's four-card rhythm.
              <PostCard
                key={post.id}
                url={post.url}
                title={post.title}
                cover={post.cover}
                category={post.category}
                date={post.date}
                wide={i % 4 === 0 || i % 4 === 3}
                fallbackMedia={fallback}
                attrs={{ 'data-news-categories': post.categoryIds.join(',') }}
              />
            ))}
          </div>
          {buttonVisible(button) && (
            <div {...reveal} className="wrapper py-from-20 py-to-60 flex-center">
              <a
                href={buttonUrl}
                target={button.target || '_self'}
                className="relative block cursor-pointer group/button bg-white border-2 border-primary [box-shadow:2px_2px_0_0_#F27007] z-10 w-fit rounded-full max-md:px-20 overflow-hidden isolate gap-from-12 gap-to-24 max-md:w-fit"
              >
                <div className="flex-center gap-from-14 gap-to-26 rounded-full h-55 max-md:h-50 max-sm:h-42 md:px-20 transform transition-all duration-350 ease-gsap-power2-in-out md:group-hover/button:-translate-y-full">
                  <span className="text-from-14 text-to-16 text-primary font-medium md:group-hover/button:-translate-y-full delay-200 duration-200">{button.text}</span>
                </div>
                <div
                  className="absolute inset-0 flex-center gap-from-14 gap-to-26 rounded-full transform bg-primary translate-y-[120%] max-md:hidden transition-all md:group-hover/button:ease-gsap-power2-in-out duration-350 group-hover/button:translate-y-0"
                  aria-hidden="true"
                >
                  <span className="text-from-14 text-to-16 text-white font-medium translate-y-[120%] md:group-hover/button:translate-y-0 delay-200 duration-200">{button.text}</span>
                </div>
              </a>
            </div>
          )}
        </div>
      </section>
      <script type="module" dangerouslySetInnerHTML={{ __html: FILTER_SCRIPT }} />
    </>
  )
}
