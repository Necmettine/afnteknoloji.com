import { Fragment } from 'react'

import { attrs } from '@/components/ui-post/attrs'
import { PrintButton } from '@/components/ui-post/PrintButton'
import { Media } from '@/components/ui/Media'
import { richTextHtml } from '@/components/ui/RichText'
import { localePath, translator, type Locale } from '@/lib/i18n'
import { pageUrlByPlaceholder, payload, postUrl } from '@/lib/payload'
import type { Post, Setting } from '@/payload-types'

/** A draft or a scheduled post is not public yet (PostController: published_at null or in the future → 404). */
export async function getPost(locale: Locale, slug: string): Promise<Post | null> {
  const res = await (await payload()).find({
    collection: 'posts',
    locale,
    where: {
      slug: { equals: slug },
      _status: { equals: 'published' },
      publishedAt: { less_than_equal: new Date().toISOString() },
    },
    limit: 1,
    depth: 2,
  })
  return (res.docs[0] as Post | undefined) ?? null
}

const SITE_URL = (process.env.NEXT_PUBLIC_SERVER_URL || 'https://bulentborekcilik.com').replace(/\/+$/, '')

/** Port of resources/views/post/detail.blade.php (a blog post: hero, cover, share bar, body). */
export async function PostPage({ post, locale, settings }: { post: Post; locale: Locale; settings: Setting }) {
  const t = translator(locale)
  const newsUrl = await pageUrlByPlaceholder('news', locale)
  // $post->url was absolute: the share links need it so.
  const shareUrl = SITE_URL + postUrl(locale, post.slug ?? '')
  const encodedUrl = encodeURIComponent(shareUrl)
  const shareLinks = {
    facebook: [`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`, t("Facebook'ta paylaş")],
    whatsapp: [`https://wa.me/?text=${encodeURIComponent(`${post.title} ${shareUrl}`)}`, t("WhatsApp'ta paylaş")],
    x: [`https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodeURIComponent(post.title)}`, t("X'te paylaş")],
    linkedin: [`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`, t("LinkedIn'de paylaş")],
  } as const
  const trail = [
    { title: t('Anasayfa'), url: localePath(locale, '') },
    ...(newsUrl ? [{ title: t('Haber & Blog'), url: newsUrl }] : []),
    { title: post.title, url: shareUrl },
  ]
  const reveal = attrs({ reveal: 'bottom' })

  return (
    <>
      <section className="relative px-20 pt-96 max-sm:pt-77 lg:h-[70svh] lg:max-h-1080 lg:min-h-600 overflow-clip bg-[#1E1E1E]">
        <div className="absolute-center h-full opacity-5 pointer-events-none max-md:hidden">
          <img className="full-contain object-bottom" src="/assets/image/line.webp" alt="" aria-hidden="true" />
        </div>
        <div className="container h-full max-sm:px-20 max-lg:pt-30 max-md:py-60 max-sm:py-40">
          <div className="wrapper flex-col flex justify-end items-center h-full">
            <div className="wrapper flex-col gap-from-12 gap-to-2 flex items-start justify-start w-full max-md:items-center max-md:justify-center max-md:text-center">
              <nav
                aria-label={t('Sayfa yolu')}
                data-animate="toggle once threshold:0.1"
                {...reveal}
                className="wrapper-location relative z-20 flex flex-wrap items-center justify-center gap-10"
              >
                {trail.map((crumb, i) => (
                  <Fragment key={i}>
                    {i > 0 && <span className="icon-arrow-right flex-center text-from-12 text-to-16 text-white/30" aria-hidden="true"></span>}
                    <a
                      href={crumb.url}
                      aria-current={i === trail.length - 1 ? 'page' : undefined}
                      className="text-from-14 text-to-16 text-white/50 md:hover:text-white duration-500"
                    >
                      {crumb.title}
                    </a>
                  </Fragment>
                ))}
              </nav>
              <h1 className="split md:opacity-0 text-from-30 text-to-90 md:max-w-750 3xl:max-w-800 leading-[1.2] italic max-md:text-center font-secondary text-white tracking-[-4px] max-2xl:tracking-[-3px] max-xl:tracking-[-2px] max-lg:tracking-[-1px] max-md:tracking-[-0.5px]">
                {post.title}
              </h1>
            </div>
            <div className="flex items-center justify-end w-full pr-from-40 pr-to-120">
              <button type="button" data-scroll=".blog-section" className="svg-container cursor-pointer group flex-center relative max-md:hidden translate-y-50">
                <span className="absolute-center flex-center flex-col gap-6">
                  <svg className="group" xmlns="http://www.w3.org/2000/svg" width="21" height="34" viewBox="0 0 21 34" fill="none" aria-hidden="true">
                    <rect className="md:opacity-25 md:group-hover:opacity-100 duration-500" x="0.373407" y="0.373407" width="19.5665" height="32.7104" rx="9.78325" stroke="white" strokeWidth="0.746813" />
                    <path className="md:group-hover:translate-y-5 duration-500" d="M10.1641 8.96094L10.1641 13.7405" stroke="white" strokeWidth="2.3898" strokeLinecap="round" />
                  </svg>
                  <span className="text-[14px] text-white font-light">{t('Kaydır ve Keşfet')}</span>
                </span>
                <svg width="434" height="217" viewBox="0 0 434 217" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <path d="M 0.5 216.606 A 216.106 216.106 0 0 1 433.213 216.606" stroke="white" strokeWidth="1" fill="none" opacity="0.15" />
                  <path
                    className="arc-path [stroke-dasharray:680] [stroke-dashoffset:680] [transition:stroke-dashoffset_1.4s_cubic-bezier(0.4,0,0.2,1)] group-hover:[stroke-dashoffset:0]"
                    d="M 0.5 216.606 A 216.106 216.106 0 0 1 433.213 216.606"
                    stroke="white"
                    strokeWidth="1"
                    fill="none"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="blog-section relative z-10 before:absolute before:top-0 before:left-0 before:-z-1 before:w-full before:h-1/2 before:bg-[#1E1E1E]">
        <div className="container max-sm:px-20">
          <div className="wrapper">
            <div className="image w-full h-from-350 h-to-770 parallax-wrap overflow-clip rounded-[30px] max-lg:rounded-[20px] max-md:rounded-[15px] max-md:h-auto max-md:aspect-10/6">
              <Media
                media={post.cover}
                fallbackMedia={settings.general?.defaultImage}
                alt={post.title}
                className="full-cover rounded-[30px] max-lg:rounded-[20px] max-md:rounded-[15px] parallax-img md:scale-[1.3] 3xl:scale-[1.5]"
                width={1840}
                height={770}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="relative py-from-20 py-to-100">
        <div className="container max-sm:px-20">
          <div
            data-animate="toggle once threshold:0.1"
            {...reveal}
            className="wrapper grid grid-cols-[1fr_10fr] items-start justify-between gap-from-15 gap-to-30 max-md:grid-cols-1"
          >
            <div className="sticky sticky-item">
              <ul className="flex flex-col items-center gap-22 max-md:flex-row max-md:items-center max-md:justify-center">
                <li>
                  <a
                    href={shareLinks.facebook[0]}
                    target="_blank"
                    rel="noopener"
                    aria-label={shareLinks.facebook[1]}
                    className="icon-facebook flex-center text-from-18 text-to-25 text-black/30 md:hover:text-primary duration-500"
                  ></a>
                </li>
                <li className="w-20!">
                  <button
                    type="button"
                    data-copy-button=""
                    data-copy-content={shareUrl}
                    data-tooltip-text={t('Sayfa kopyalandı!')}
                    data-tooltip-option="bottom #F27007"
                    aria-label={t('Bağlantıyı kopyala')}
                    className="icon-link flex-center w-20! text-from-18 text-to-25 cursor-pointer text-black/30 md:hover:text-primary duration-500"
                  ></button>
                </li>
                {(['whatsapp', 'x', 'linkedin'] as const).map((network) => (
                  <li key={network}>
                    <a
                      href={shareLinks[network][0]}
                      target="_blank"
                      rel="noopener"
                      aria-label={shareLinks[network][1]}
                      className={`icon-${network} flex-center text-from-18 text-to-25 text-black/30 md:hover:text-primary duration-500`}
                    ></a>
                  </li>
                ))}
                <li>
                  <PrintButton label={t('Yazdır')} />
                </li>
              </ul>
            </div>
            <div className="md:max-w-1100">
              <article className="prose max-md:text-center" dangerouslySetInnerHTML={{ __html: richTextHtml(post.body) }} />
              {newsUrl ? (
                <div className="max-md:flex-center">
                  <a
                    href={newsUrl}
                    className="group/i flex items-center gap-10 w-fit mt-from-15 mt-to-30 relative before:absolute md:hover:before:bg-primary before:duration-500 before:bottom-0 before:left-0 before:w-full before:h-1 before:bg-black"
                  >
                    <i className="icon-back flex-center text-black md:group-hover/i:text-primary duration-500 text-[16px]" aria-hidden="true"></i>
                    <span className="text-[16px] text-black md:group-hover/i:text-primary duration-500 font-medium tracking-[-0.3px]">{t('Geri Dön')}</span>
                  </a>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
