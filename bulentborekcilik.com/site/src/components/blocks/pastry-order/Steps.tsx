import { Media } from '@/components/ui/Media'

import type { BlockProps } from '../types'

/**
 * The view's @push('scripts') module (pastry-order.html's own script), printed once per page. The
 * legacy runtime starts after hydration, so it waits for window.gsap before marking anything.
 */
const SCRIPT = `(() => {
  if (window.__pastryStepsInit) return
  window.__pastryStepsInit = true

  function initPastrySteps() {
    revealSteps()

    const svgPath = document.querySelector('.pastry-section .svg-animate path')
    if (!svgPath || !window.gsap || !window.ScrollTrigger || window.innerWidth <= 1024) return

    const svgEl = svgPath.closest('svg')
    svgEl.style.transform = 'translateZ(0)'
    svgEl.style.willChange = 'transform'
    svgPath.style.willChange = 'stroke-dashoffset'

    const pathLength = svgPath.getTotalLength()
    const length = pathLength > 0 ? pathLength : 2900
    svgPath.setAttribute('stroke-dasharray', length)
    svgPath.setAttribute('stroke-dashoffset', length)

    const sectionHeight = document.querySelector('.pastry-section')?.getBoundingClientRect().height || 1000

    window.gsap.to(svgPath, {
      strokeDashoffset: 0,
      ease: 'none',
      scrollTrigger: { trigger: '.pastry-section', start: 'top 60%', end: \`+=\${sectionHeight}\`, scrub: true },
    })
  }

  function revealSteps() {
    const descItems = document.querySelectorAll('.pastry-section .desc-item')
    if (!descItems.length) return

    const reveal = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return

          entry.target.classList.add('active')
          reveal.unobserve(entry.target)
        })
      },
      { rootMargin: '0px 0px -20% 0px' },
    )

    descItems.forEach((item) => reveal.observe(item))
  }

  let tries = 0
  const wait = () => ((window.gsap && window.ScrollTrigger) || ++tries > 200 ? initPastrySteps() : setTimeout(wait, 50))
  wait()
})()`

const FRAME =
  'relative border-10 border-white rounded-[30px] duration-500 max-lg:rounded-[20px] max-md:rounded-[15px] sm:[box-shadow:0_228px_64px_0_rgba(0,0,0,0.00),0_146px_58px_0_rgba(0,0,0,0.01),0_82px_49px_0_rgba(0,0,0,0.05),0_36px_36px_0_rgba(0,0,0,0.09),0_9px_20px_0_rgba(0,0,0,0.10)]'

/** Port of page-blocks/pastry-order/steps.blade.php: the ordering steps along the self-drawing line. */
export function Steps({ block, ctx }: BlockProps<'pastryOrderSteps'>) {
  const steps = (block.steps ?? []).filter((s) => Boolean(s.title || s.text))
  if (steps.length === 0) return null
  const fallbackMedia = ctx.settings.general?.defaultImage

  return (
    <>
      <section className="pastry-section py-from-30 py-to-120 relative bg-secondary overflow-clip">
        <div className="absolute-center w-full h-full" aria-hidden="true">
          <svg className="svg-animate w-full h-full" width="247" height="1715" viewBox="0 0 247 1715" fill="none" xmlns="http://www.w3.org/2000/svg">
            {' '}
            <path
              strokeDasharray="2900"
              strokeDashoffset="2900"
              d="M126.584 0V351.5C122.094 423.5 42.5825 477.5 13.0844 414C-21.4913 339.569 151.582 285 126.584 585.5V1469C126.584 1604 207.666 1627.5 235.082 1573.5C262.498 1519.5 112.582 1423.5 126.584 1714.5"
              stroke="#F27007"
              strokeWidth="17"
            />{' '}
          </svg>
        </div>
        <div className="container max-sm:px-20">
          <div className="wrapper relative">
            {steps.map((step, i) => {
              // Blade's $loop->even: the 2nd, 4th... step (odd index).
              const even = i % 2 === 1
              const image = (
                <div className="image w-full h-265 max-sm:h-auto max-sm:aspect-10/6">
                  <Media media={step.image} fallbackMedia={fallbackMedia} alt="" className="full-cover rounded-[30px] max-lg:rounded-[20px] max-md:rounded-[15px]" loading="lazy" />
                </div>
              )
              return (
                <div
                  key={step.id ?? i}
                  className={
                    'desc-item group/item grid grid-cols-2 max-sm:grid-cols-1 items-center py-from-30 py-to-120 max-sm:py-15 gap-from-40 gap-to-120 max-w-950 mx-auto relative max-sm:gap-15' +
                    (even ? ' max-sm:flex max-sm:flex-col-reverse' : '')
                  }
                >
                  <div className="desc lg:scale-0 group-[&.active]/item:scale-100 duration-500 absolute-center max-md:hidden">
                    <div className="size-50 rounded-full bg-white relative before:absolute-center before:size-[50%] before:rounded-full before:bg-primary translate-x-3"></div>
                  </div>
                  {!even && <div className={`${FRAME} sm:max-w-400 group-[&.active]/item:rotate-[5deg]`}>{image}</div>}
                  <div className="flex flex-col items-start w-full gap-from-12 gap-to-30 max-sm:items-center max-sm:text-center md:translate-y-30 md:opacity-0 md:group-[&.active]/item:translate-y-0 md:group-[&.active]/item:opacity-100 duration-500">
                    {step.icon ? (
                      <div className="image size-from-30 size-to-50">
                        <Media media={step.icon} fallback={false} alt="" className="full-contain" width={50} height={50} loading="lazy" />
                      </div>
                    ) : null}
                    <div className="prose-pastry [&_h1,h2,h3,h4,h5,h6]:font-secondary">
                      {step.title ? <h3>{step.title}</h3> : null}
                      {step.text ? <p>{step.text}</p> : null}
                    </div>
                  </div>
                  {even && (
                    <div className="flex items-center justify-end max-md:block max-sm:w-full">
                      <div className={`${FRAME} group-[&.active]/item:rotate-[-4deg]`}>{image}</div>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </section>
      <script type="module" dangerouslySetInnerHTML={{ __html: SCRIPT }} />
    </>
  )
}
