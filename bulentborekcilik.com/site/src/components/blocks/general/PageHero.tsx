import { Fragment } from 'react'

import type { BlockProps } from '../types'
import { HeroLine, HERO_LINE_SCRIPT } from './partials/HeroLine'
import { ScrollButton } from './partials/ScrollButton'
import { pageHeroData, reveal } from './shared'

/** Port of components/page-blocks/general/page-hero.blade.php: the inner pages' dark opening. */
export function PageHero({ block, ctx }: BlockProps<'generalPageHero'>) {
  const { title, trail } = pageHeroData(block.title, ctx)
  const t = ctx.t

  return (
    <>
      <section className="relative px-20 pt-96 max-sm:pt-77 lg:h-[70svh] lg:max-h-1080 lg:min-h-600 overflow-clip bg-[#1E1E1E]">
        {block.animated_line ? (
          <div className="absolute left-1/2 -translate-x-1/2 top-[20%] h-full opacity-5 pointer-events-none max-md:hidden">
            <HeroLine />
          </div>
        ) : (
          /* Part of the design. */
          <div className="absolute-center h-full opacity-5 pointer-events-none max-md:hidden">
            <img className="full-contain object-bottom" src="/assets/image/line.webp" alt="" aria-hidden="true" />
          </div>
        )}
        <div className="container h-full max-sm:px-20 max-lg:pt-30 max-md:py-60 max-sm:py-40">
          <div className="wrapper flex-col flex justify-end items-center h-full">
            <div className="wrapper flex-col gap-from-12 gap-to-20 flex w-full items-center justify-center text-center">
              {trail.length > 1 && (
                <nav aria-label={t('Sayfa yolu')} {...reveal} className="wrapper-location relative z-20 flex flex-wrap items-center justify-center gap-10">
                  {trail.map((crumb, i) => (
                    <Fragment key={i}>
                      {i > 0 && <span className="icon-arrow-right flex-center text-[12px] text-white/30" aria-hidden="true"></span>}
                      <a href={crumb.url} aria-current={i === trail.length - 1 ? 'page' : undefined} className="text-from-14 text-to-16 text-white/50 md:hover:text-white duration-500">
                        {crumb.title}
                      </a>
                    </Fragment>
                  ))}
                </nav>
              )}
              {title && (
                <h1 className="split md:opacity-0 text-from-30 text-to-100 md:max-w-600 leading-[1.2] italic font-secondary text-white tracking-[-4px] max-2xl:tracking-[-3px] max-xl:tracking-[-2px] max-lg:tracking-[-1px] max-md:tracking-[-0.5px]">
                  {title}
                </h1>
              )}
            </div>
            <div className="flex-center w-full">
              <ScrollButton t={t} />
            </div>
          </div>
        </div>
      </section>
      {block.animated_line && <script type="module" dangerouslySetInnerHTML={{ __html: HERO_LINE_SCRIPT }} />}
    </>
  )
}
