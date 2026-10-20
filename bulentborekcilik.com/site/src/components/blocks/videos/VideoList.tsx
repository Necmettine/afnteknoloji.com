import { youtubeId } from '@/blocks/videos/VideoList'
import { Media, mediaUrl } from '@/components/ui/Media'

import type { BlockProps } from '../types'

/**
 * Port of page-blocks/videos/video-list.blade.php (+ Videos\VideoListBlock::renderData): the video
 * grid, each card opening in Fancybox. A YouTube card takes its cover straight from i.ytimg.com
 * (the old site stored a copy of the same maxresdefault image).
 */
export function VideoList({ block, ctx }: BlockProps<'videosVideoList'>) {
  const items = (block.items ?? [])
    .map((item) => {
      // A row without a type predates the choice: it is a YouTube link.
      const youtube = item.type !== 'video'
      const id = youtube ? youtubeId(item.url) : null
      return {
        ...item,
        youtube,
        href: youtube ? item.url : mediaUrl(item.video),
        thumbnail: id ? `https://i.ytimg.com/vi/${id}/maxresdefault.jpg` : null,
      }
    })
    .filter((item) => Boolean(item.href))
  if (items.length === 0) return null

  return (
    <section className="relative py-from-20 py-to-60 bg-secondary">
      <div className="container max-w-1300 max-sm:px-20">
        <div className="wrapper grid grid-cols-3 gap-from-18 gap-to-35 max-md:grid-cols-2 max-sm:grid-cols-1">
          {items.map((item, i) => (
            <a
              key={item.id ?? i}
              href={item.href ?? undefined}
              data-fancybox="videos"
              data-type={item.type === 'video' ? 'html5video' : undefined}
              data-caption={item.title || undefined}
              className="group/item item flex flex-col items-start w-full gap-from-13 gap-to-26"
            >
              <div className="relative w-full">
                <span className="absolute-center z-2" aria-hidden="true">
                  <i className="icon-play-2 flex-center text-white text-[12px] size-from-40 size-to-54 rounded-full bg-white/30 md:group-hover/item:bg-primary duration-500 backdrop-blur-[7.5px]"></i>
                </span>
                <div className="image w-full h-260 max-md:h-auto max-md:aspect-10/6">
                  {item.thumbnail ? (
                    <img className="full-cover rounded-[20px] max-md:rounded-[15px]" src={item.thumbnail} alt={item.title ?? ''} width="640" height="360" loading="lazy" />
                  ) : (
                    <Media
                      media={item.cover || item.video}
                      fallbackMedia={ctx.settings.general?.defaultImage}
                      alt={item.title ?? ''}
                      autoPlay={false}
                      loop={false}
                      className="full-cover rounded-[20px] max-md:rounded-[15px]"
                      width={640}
                      height={360}
                    />
                  )}
                </div>
              </div>
              <div className="flex items-start gap-16">
                <div className="image size-from-40 size-to-48 shrink-0">
                  <img className="full-contain" width="48" height="48" src="/assets/image/bb.webp" alt="" aria-hidden="true" loading="lazy" />
                </div>
                <div className="flex flex-col items-start gap-10">
                  {item.title ? <h2 className="text-from-16 text-to-18 text-black font-semibold tracking-[-0.1px]">{item.title}</h2> : null}
                  {item.views ? <div className="text-[14px] text-[#6C6C6C] font-medium">{item.views}</div> : null}
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
