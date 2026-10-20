import { attrs } from '@/components/ui-post/attrs'
import { buttonVisible } from '@/components/ui/Button'
import { Media } from '@/components/ui/Media'

import type { BlockProps } from '../types'

/** Port of page-blocks/videos/youtube-channel.blade.php: the YouTube channel strip. */
export function YoutubeChannel({ block, ctx }: BlockProps<'videosYoutubeChannel'>) {
  const stats = (block.stats ?? []).map((s) => s?.text).filter((s): s is string => Boolean(s))
  const button = block.button

  return (
    <section className="videos-section relative py-from-17 py-to-35 bg-white">
      <div className="container max-w-1300 max-sm:px-20">
        <div
          data-animate="toggle once threshold:0.1"
          {...attrs({ reveal: 'bottom' })}
          className="wrapper flex-between gap-from-15 gap-to-30 max-md:flex-col max-md:text-center"
        >
          <div className="flex items-center gap-from-14 gap-to-23 max-md:flex-col">
            {block.logo ? (
              <div className="image size-from-50 size-to-83">
                <Media
                  media={block.logo}
                  fallbackMedia={ctx.settings.general?.defaultImage}
                  alt={block.channel ?? ''}
                  className="full-contain"
                  width={83}
                  height={83}
                  loading="lazy"
                />
              </div>
            ) : null}
            <div className="flex flex-col items-start max-md:items-center max-md:text-center gap-12">
              {block.label ? <div className="text-from-16 text-to-20 text-black font-light tracking-[-0.2px]">{block.label}</div> : null}
              {block.channel ? <h2 className="text-from-17 text-to-23 text-black font-semibold tracking-[-0.2px]">{block.channel}</h2> : null}
              {stats.length > 0 && (
                <div className="flex items-center gap-from-12 gap-to-20">
                  {stats.map((stat, i) => (
                    <div key={i} className="flex items-center gap-from-12 gap-to-20">
                      <span className="text-[14px] text-black font-light">{stat}</span>
                      {i < stats.length - 1 && <span className="size-4 rounded-full bg-black" aria-hidden="true"></span>}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
          {block.description ? <div className="text-[14px] text-black/60 font-light md:max-w-370">{block.description}</div> : null}
          {buttonVisible(button) && (
            <a
              href={button.action || 'javascript:void(0);'}
              target={button.target ?? '_self'}
              rel={button.target === '_blank' ? 'noopener' : undefined}
              className="flex items-center gap-from-12 gap-to-17 border border-[#E50000] md:hover:bg-white duration-500 group/i bg-[#E50000] rounded-[10px] h-43 px-30 max-lg:px-20 max-md:px-15"
            >
              <span className="text-[14px] text-white md:group-hover/i:text-[#E50000] duration-500 font-semibold">{button.text}</span>
              <i className="icon-youtube flex-center text-white md:group-hover/i:text-[#E50000] duration-500 text-from-20 text-to-30" aria-hidden="true"></i>
            </a>
          )}
        </div>
      </div>
    </section>
  )
}
