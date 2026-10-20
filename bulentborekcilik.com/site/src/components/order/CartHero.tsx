import { Fragment } from 'react'

/** data-animate + the non-standard `reveal` attribute the legacy animation script reads (spread: React prints unknown attributes as-is). */
const REVEAL = { 'data-animate': 'toggle once threshold:0.1', reveal: 'bottom' } as Record<string, string>


/**
 * The cart page's hero: x-page-blocks.general.page-hero (page-hero.blade.php with its
 * scroll-button partial) as cart/index.blade.php called it, with a fixed title and trail.
 */
export function CartHero({
  title,
  trail,
  scrollLabel,
  breadcrumbLabel,
}: {
  title: string
  trail: { title: string; url: string }[]
  scrollLabel: string
  breadcrumbLabel: string
}) {
  return (
    <section className="relative px-20 pt-96 max-sm:pt-77 lg:h-[70svh] lg:max-h-1080 lg:min-h-600 overflow-clip bg-[#1E1E1E]">
      {/* Part of the design. */}
      <div className="absolute-center h-full opacity-5 pointer-events-none max-md:hidden">
        <img className="full-contain object-bottom" src="/assets/image/line.webp" alt="" aria-hidden="true" />
      </div>
      <div className="container h-full max-sm:px-20 max-lg:pt-30 max-md:py-60 max-sm:py-40">
        <div className="wrapper flex-col flex justify-end items-center h-full">
          <div className="wrapper flex-col gap-from-12 gap-to-20 flex w-full items-center justify-center text-center">
            {trail.length > 1 ? (
              <nav
                aria-label={breadcrumbLabel}
                {...REVEAL}
                className="wrapper-location relative z-20 flex flex-wrap items-center justify-center gap-10"
              >
                {trail.map((crumb, i) => (
                  <Fragment key={i}>
                    {i > 0 ? <span className="icon-arrow-right flex-center text-[12px] text-white/30" aria-hidden="true"></span> : null}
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
            ) : null}
            {title ? (
              <h1 className="split md:opacity-0 text-from-30 text-to-100 md:max-w-600 leading-[1.2] italic font-secondary text-white tracking-[-4px] max-2xl:tracking-[-3px] max-xl:tracking-[-2px] max-lg:tracking-[-1px] max-md:tracking-[-0.5px]">
                {title}
              </h1>
            ) : null}
          </div>
          <div className="flex-center w-full">
            {/* The prototype's scroll-down button; it scrolls to the section after the hero. */}
            <button data-scroll="main>section:nth-of-type(2)" className="svg-container cursor-pointer group flex-center relative max-md:hidden translate-y-45">
              <div className="absolute-center flex-center flex-col gap-6">
                <svg className="group" xmlns="http://www.w3.org/2000/svg" width="21" height="34" viewBox="0 0 21 34" fill="none">
                  <rect className="md:opacity-25 md:group-hover:opacity-100 duration-500" x="0.373407" y="0.373407" width="19.5665" height="32.7104" rx="9.78325" stroke="white" strokeWidth="0.746813" />
                  <path className="md:group-hover:translate-y-5 duration-500" d="M10.1641 8.96094L10.1641 13.7405" stroke="white" strokeWidth="2.3898" strokeLinecap="round" />
                </svg>
                <span className="text-[14px] text-white font-light">{scrollLabel}</span>
              </div>
              <svg width="434" height="217" viewBox="0 0 434 217" fill="none" xmlns="http://www.w3.org/2000/svg">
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
  )
}
