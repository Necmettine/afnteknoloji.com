import type { ComponentPropsWithoutRef } from 'react'

import { Media } from '@/components/ui/Media'
import { formatDate } from '@/lib/format'
import { localePath, routeWords, type Locale, type T } from '@/lib/i18n'
import type { Category, Post } from '@/payload-types'

type Props = Omit<ComponentPropsWithoutRef<'a'>, 'href' | 'title'> & {
  post: Post
  locale: Locale
  t?: T
  /** The three-column card of the grid's rhythm (index % 4 ∈ {0, 3}). */
  wide?: boolean
  /** The site's default picture for a post without a cover. */
  fallbackMedia?: Parameters<typeof Media>[0]['fallbackMedia']
}

/** The first category's title, when the categories came back populated. */
export const postCategory = (post: Post): string | null => {
  const first = post.categories?.[0]
  return first && typeof first === 'object' ? (first as Category).title : null
}

/**
 * Port of components/ui/post-card.blade.php: the news card shared by the home news section and the
 * news & blog listing. Extra attributes (className, data-news-categories, ...) land on the <a>, as
 * Blade's $attributes did.
 */
export function PostCard({ post, locale, t: _t, wide = false, fallbackMedia, className, ...rest }: Props) {
  // lib/payload's postUrl, inlined so a client component (the post listing) can use the card too.
  const url = post.slug ? localePath(locale, `${routeWords[locale].post}/${post.slug}`) : 'javascript:void(0);'
  const category = postCategory(post)
  const date = formatDate(post.publishedAt)

  return (
    <a
      href={url}
      title={post.title}
      {...rest}
      className={[
        'group/b relative before:absolute-full before:z-2 before:pointer-events-none before:[background:linear-gradient(180deg,rgba(0,0,0,0.00)_22.19%,rgba(0,0,0,0.80)_73.98%)] before:rounded-[15px]',
        wide ? 'md:col-span-3 xl:aspect-9/4' : 'md:col-span-2 xl:aspect-6/4',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <div className="image absolute-full overflow-clip rounded-[15px]">
        <Media
          media={post.cover}
          fallbackMedia={fallbackMedia}
          alt={post.title}
          className="full-cover rounded-[15px] md:group-hover/b:scale-110 duration-500"
          width={907}
          height={453}
          loading="lazy"
        />
      </div>
      <div className="flex flex-col items-start justify-between w-full relative z-2 p-from-20 p-to-40 gap-60 max-lg:gap-70 max-md:gap-30 max-sm:gap-60 h-full max-xl:gap-120">
        <div className="flex-between gap-from-15 gap-to-30 w-full">
          {category ? (
            <div className="text-from-12 text-to-16 text-black flex-center font-medium tracking-[-0.4px] md:h-48 max-md:py-5 px-30 max-lg:px-20 max-md:px-12 bg-white rounded-full uppercase">
              {category}
            </div>
          ) : null}
          <div className="relative isolate block overflow-hidden bg-white md:group-hover/b:bg-primary duration-400 rounded-full size-from-32 size-to-48" aria-hidden="true">
            <span className="icon-arrow-rotate text-[14px] size-full leading-[1.2] font-medium text-black flex-center transition-transform ease-gsap-power2-in-out duration-400 md:group-hover/b:translate-x-full md:group-hover/b:-translate-y-full"></span>
            <span className="icon-arrow-rotate text-[14px] absolute top-0 left-0 flex-center size-full translate-y-full -translate-x-full leading-[1.2] font-medium md:group-hover/b:ease-gsap-power2-in-out text-white transition-transform duration-400 md:group-hover/b:translate-y-0 md:group-hover/b:translate-x-0"></span>
          </div>
        </div>
        <div className="flex flex-col items-start w-full gap-from-12 gap-to-20">
          {date ? (
            <div className="flex items-center gap-15 max-md:gap-12">
              <svg className="max-md:size-14" xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 17 17" fill="none" aria-hidden="true">
                <path
                  d="M0.498087 13.9785H2.98832V15.4726C2.98832 15.7477 3.21131 15.9707 3.48636 15.9707H16.502C16.777 15.9707 17 15.7477 17 15.4726V2.52343C17 2.24838 16.777 2.02539 16.502 2.02539H14.0117V1.52734C14.0117 1.25229 13.7887 1.0293 13.5137 1.0293C13.2386 1.0293 13.0156 1.25229 13.0156 1.52734V2.02539H10.4922V1.52734C10.4922 1.25229 10.2692 1.0293 9.99416 1.0293C9.71911 1.0293 9.49612 1.25229 9.49612 1.52734V2.02539H7.00589V1.52734C7.00589 1.25229 6.7829 1.0293 6.50784 1.0293C6.23279 1.0293 6.0098 1.25229 6.0098 1.52734V2.02539H3.48636C3.21131 2.02539 2.98832 2.24838 2.98832 2.52343V5.51171C2.98832 9.18231 1.4628 12.0061 0.179238 13.0978C0.0181372 13.2321 -0.0415951 13.4528 0.0297583 13.65C0.101178 13.8472 0.288377 13.9785 0.498087 13.9785ZM16.0039 14.9746H3.98441V13.9785H13.5137C13.6302 13.9785 13.743 13.9377 13.8325 13.863C14.4313 13.3644 15.3586 12.1771 16.0039 10.6565V14.9746ZM3.98441 3.02148H6.0098V3.51953C6.0098 3.79458 6.23279 4.01757 6.50784 4.01757C6.7829 4.01757 7.00589 3.79458 7.00589 3.51953V3.02148H9.49612V3.51953C9.49612 3.79458 9.71911 4.01757 9.99416 4.01757C10.2692 4.01757 10.4922 3.79458 10.4922 3.51953V3.02148H13.0156V3.51953C13.0156 3.79458 13.2386 4.01757 13.5137 4.01757C13.7887 4.01757 14.0117 3.79458 14.0117 3.51953V3.02148H16.0039V5.01366H3.98441V3.02148ZM3.97588 6.00942H15.9951C15.8829 9.16886 14.6702 11.6547 13.3184 12.9824H1.63094C3.1627 11.0307 3.8937 8.48943 3.97588 6.00942Z"
                  fill="white"
                />
              </svg>
              <span className="text-from-14 text-to-16 text-white font-medium tracking-[-0.3px]">{date}</span>
            </div>
          ) : null}
          <h3 className="text-from-20 text-to-50 text-white font-secondary tracking-[-2.2px] max-lg:tracking-[-1px] max-md:tracking-[-0.5px] leading-none">{post.title}</h3>
        </div>
      </div>
    </a>
  )
}
