import { buttonHref, buttonVisible } from '@/components/ui/Button'
import { Media } from '@/components/ui/Media'
import { richTextHtml } from '@/components/ui/RichText'

import type { BlockProps } from '../types'

/**
 * The view's clean-up of editor HTML: headings keep their look but leave the outline
 * (role="none"), pasted inline styles and non-breaking spaces are dropped.
 */
function cleanContent(html: string): string {
  if (!html) return html
  return html
    .replace(/<(h[1-6])(?![^>]*\brole=)/gi, '<$1 role="none"')
    .replace(/\sstyle="[^"]*"/gi, '')
    .replace(/&nbsp;| /g, ' ')
}

/** Port of page-blocks/home/visit.blade.php (hero-modul-5). */
export function HomeVisit({ block, ctx }: BlockProps<'homeVisit'>) {
  const content = cleanContent(richTextHtml(block.content))
  const button = block.button

  return (
    <section className="relative max-w-1920 mx-auto py-from-20 py-to-60 max-md:py-0">
      <div className="px-from-15 px-to-30 max-md:p-0">
        <div className=" max-sm:px-20 relative p-from-30 p-to-120">
          <div className="absolute-full pointer-events-none before:absolute-full before:[background:linear-gradient(270deg,rgba(22,22,22,0.00)_0%,#161616_80.76%)] before:rounded-[20px] max-md:before:rounded-none before:pointer-events-none">
            <Media
              media={block.video}
              fallbackMedia={ctx.settings.general?.defaultImage}
              alt={block.title ?? undefined}
              className="full-cover rounded-[20px] max-md:rounded-none"
              width="1860"
              height="1018"
              loading="lazy"
            />
          </div>
          <div className="wrapper relative z-2">
            <div className="flex flex-col items-start gap-5 pb-from-15 pb-to-30">
              {block.title ? (
                <h2 className="split md:opacity-0 text-from-36 text-to-128 text-white font-secondary italic leading-[1.2] text-balance tracking-[-5px] max-2xl:tracking-[-3px] max-xl:tracking-[-2px] max-lg:tracking-[-1px] max-md:tracking-[-0.5px] md:max-w-[max(750px,8.5em)]">
                  {block.title}
                </h2>
              ) : null}
              {block.subtitle ? (
                <div className="split md:opacity-0 text-from-24 text-to-58 text-white/50 font-secondary italic leading-[1.1] text-balance md:max-w-[max(600px,13.8em)] tracking-[-2px] max-lg:tracking-[-1px] max-md:tracking-[-0.5px]">
                  {block.subtitle}
                </div>
              ) : null}
            </div>
            {content ? (
              <div
                className="prose [&_h5]:text-pretty [&_h6]:text-pretty [&_h6]:last:text-white/50 [--prose-color:var(--color-white)] md:max-w-[min(max(600px,39vw),750px)]"
                dangerouslySetInnerHTML={{ __html: content }}
              />
            ) : null}
            {buttonVisible(button) ? (
              <a
                href={buttonHref(button)}
                target={button.target ?? '_self'}
                className="relative border-2 border-primary [box-shadow:2.675px_1.783px_0_0_#F27007] flex-center w-fit mt-from-15 mt-to-30 px-30 cursor-pointer group/button h-60 max-md:h-50 shrink-0 bg-white z-10 rounded-full max-md:px-20 overflow-hidden isolate gap-from-12 gap-to-24"
              >
                <div className="flex-center gap-from-14 gap-to-26 rounded-full transform transition-all duration-350 ease-gsap-power2-in-out md:group-hover/button:-translate-y-full">
                  <span className="text-from-14 text-to-16 text-primary font-bold md:group-hover/button:-translate-y-full delay-200 duration-200">{button.text}</span>
                </div>
                <div
                  className="absolute inset-0 flex-center gap-from-14 gap-to-26 rounded-full transform bg-primary translate-y-[120%] max-md:hidden transition-all md:group-hover/button:ease-gsap-power2-in-out duration-350 group-hover/button:translate-y-0"
                  aria-hidden="true"
                >
                  <span className="text-from-14 text-to-16 text-white font-bold translate-y-[120%] md:group-hover/button:translate-y-0 delay-200 duration-200">{button.text}</span>
                </div>
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  )
}
