import { isMediaDoc, mediaUrl } from '@/components/ui/Media'

import type { BlockProps } from '../types'
import { filled } from './shared'

/** Port of components/page-blocks/general/image.blade.php: a standalone image drawn as the prototype's parallax image. */
export function ImageBlock({ block }: BlockProps<'generalImage'>) {
  const url = mediaUrl(block.image)
  if (!url) return null
  const alt = filled(block.alt) ? (block.alt as string) : isMediaDoc(block.image) ? (block.image.alt ?? '') : ''

  return (
    <section className="relative pb-from-17 pb-to-35">
      <div className="container max-w-1300 max-sm:px-20">
        <div className="wrapper">
          <figure className="image w-full parallax-wrap overflow-clip h-from-350 h-to-600 max-md:h-auto max-md:aspect-10/6 rounded-[20px] max-md:rounded-[15px]">
            <img src={url} alt={alt} className="full-cover parallax-img md:scale-[1.3] 3xl:scale-[1.5] rounded-[20px] max-md:rounded-[15px]" width="1277" height="600" loading="lazy" />
          </figure>
        </div>
      </div>
    </section>
  )
}
