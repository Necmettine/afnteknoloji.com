import { Fragment } from 'react'

import { Media } from '@/components/ui/Media'

import { REVEAL_BOTTOM } from '../home/attrs'
import { getOrderableProducts, productCardImage } from '../home/data'
import type { BlockProps } from '../types'

type Card = { title?: string | null; text?: string | null } | null | undefined

/** Port of page-blocks/about-us/partials/vision-card.blade.php; `full` stretches it to the row height. */
function VisionCard({ card, full }: { card: Card; full: boolean }) {
  const lines = (card?.text ?? '').split(/\r\n|\r|\n/)
  return (
    <div className="border-10 border-[#FFF4EA] rounded-[75px] max-2xl:rounded-[70px] max-xl:rounded-[55px] max-lg:rounded-[45px] max-md:rounded-[30px]">
      <div className={`group/item relative item ${full ? 'h-full' : ''} p-from-20 p-to-60 block bg-white rounded-[60px] max-xl:rounded-[45px] max-lg:rounded-[30px] max-md:rounded-[20px]`}>
        <div className="absolute-full rounded-[60px] max-xl:rounded-[45px] max-lg:rounded-[30px] max-md:rounded-[20px] bg-primary pointer-events-none max-md:hidden z-1 md:group-hover/item:-rotate-4 duration-500"></div>
        <div className="absolute-full rounded-[60px] max-xl:rounded-[45px] max-lg:rounded-[30px] max-md:rounded-[20px] bg-white z-1 pointer-events-none max-md:hidden"></div>
        <div className="flex-between gap-from-15 gap-to-30 relative z-2 max-md:justify-center">
          <div className="image size-from-30 size-to-80 md:opacity-50 md:grayscale md:group-hover/item:opacity-100 md:group-hover/item:grayscale-0 duration-500">
            <img className="full-contain" width="60" height="60" src="/assets/image/about/icon-4.webp" alt="" aria-hidden="true" loading="lazy" />
          </div>
        </div>
        <div className="flex flex-col items-start max-md:items-center max-md:text-center gap-from-15 gap-to-30 relative z-2">
          {card?.title ? (
            <h2 className="split md:opacity-0 text-from-18 text-to-48 text-[#7B8A9980] md:group-hover/item:text-primary duration-500 font-secondary italic max-md:pt-10 max-md:text-primary">
              {card.title}
            </h2>
          ) : null}
          {card?.text ? (
            // nl2br(e($text))
            <div className="text-from-16 text-to-18 text-[#7B8A99] font-normal w-full">
              {lines.map((line, i) => (
                <Fragment key={i}>
                  {i > 0 ? <br /> : null}
                  {line}
                </Fragment>
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </div>
  )
}

/** Port of page-blocks/about-us/vision.blade.php + VisionBlock::renderData() (all orderable products, photo and name). */
export async function AboutUsVision({ block, ctx }: BlockProps<'aboutUsVision'>) {
  const { settings, locale } = ctx
  const products = (await getOrderableProducts(locale)).map((product) => ({ name: product.name, ...productCardImage(product, settings) }))
  const quote = block.quote

  return (
    <section className="relative py-from-20 py-to-80 bg-secondary">
      <div className="container max-sm:px-20">
        <div data-animate="toggle once threshold:0.1" {...REVEAL_BOTTOM} className="wrapper grid grid-cols-2 gap-from-10 gap-to-60 max-md:grid-cols-1">
          <div>
            <VisionCard card={block.vision} full={false} />
            {products.length ? (
              <div className="relative mt-from-10 mt-to-40 bg-[#F3E8DA] rounded-[40px] max-xl:rounded-[30px] max-lg:rounded-[20px] max-md:rounded-[15px] max-md:border max-md:border-black/10">
                <div className="swiperAboutMini p-from-20 p-to-60 overflow-clip">
                  <div className="swiper-wrapper">
                    {products.map((product, i) => (
                      <div key={i} className="swiper-slide group/s">
                        <div className="item flex-center pt-24 opacity-0 group-slide-active/s:opacity-100 translate-y-10 group-slide-active/s:translate-y-0 duration-500 group-slide-active/s:delay-500">
                          <div className="relative flex-center flex-col">
                            <div className="image size-from-200 size-to-330 overflow-hidden rounded-[20px] max-md:rounded-[15px]">
                              <img
                                className="size-full object-cover"
                                width="330"
                                height="330"
                                src={product.image}
                                {...(product.srcset ? { srcSet: product.srcset, sizes: '495px' } : {})}
                                alt={product.name}
                                loading="lazy"
                              />
                            </div>
                            <div className="flex-center flex-col gap-5 pt-12">
                              <span className="text-from-18 text-to-24 text-black font-semibold tracking-[-0.4px]">{product.name}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="flex-center pt-20">
                    <div className="flex-center h-full rounded-full bg-white w-fit px-15 backdrop-blur-lg max-lg:h-50">
                      <div className="swiperAboutMini-pagination pointer-events-auto! flex h-40! w-full items-center justify-start gap-15"></div>
                    </div>
                  </div>
                </div>
              </div>
            ) : null}
          </div>
          <div>
            <div className="relative w-full h-full max-md:h-500 max-sm:h-auto max-sm:aspect-10/7 max-md:before:absolute-full max-md:before:bg-black/30 max-md:before:pointer-events-none max-md:before:rounded-[15px]">
              {quote?.highlight || quote?.text ? (
                <div className="absolute top-0 left-0 flex-center w-full p-from-15 p-to-30 pt-from-30 pt-to-100">
                  <div className="text-from-20 text-to-48 text-white [&_strong]:font-bold tracking-[-0.5px] text-center md:max-w-520 italic font-secondary! leading-[1.2]">
                    <strong>
                      {quote.highlight} <br />
                    </strong>{' '}
                    {quote.text}
                  </div>
                </div>
              ) : null}
              <div className="image w-full h-full">
                <Media
                  media={quote?.image}
                  fallbackMedia={settings.general?.defaultImage}
                  alt=""
                  className="full-cover rounded-[40px] max-xl:rounded-[30px] max-lg:rounded-[20px] max-md:rounded-[15px]"
                />
              </div>
            </div>
          </div>
        </div>
        <div className="wrapper grid grid-cols-2 gap-from-10 gap-to-60 max-md:grid-cols-1 pt-from-15 pt-to-30">
          <div className="image w-full h-auto max-h-450 max-md:h-auto max-md:aspect-10/6">
            <Media
              media={block.image}
              fallbackMedia={settings.general?.defaultImage}
              alt=""
              className="full-cover rounded-[40px] max-xl:rounded-[30px] max-lg:rounded-[20px] max-md:rounded-[15px]"
              width="860"
              height="530"
            />
          </div>
          <VisionCard card={block.mission} full />
        </div>
      </div>
    </section>
  )
}
