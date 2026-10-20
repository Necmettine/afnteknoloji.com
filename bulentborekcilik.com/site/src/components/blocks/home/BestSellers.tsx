import { preload } from 'react-dom'

import { buttonHref, buttonVisible } from '@/components/ui/Button'
import { formatPrice, formatWeight } from '@/lib/format'
import { pageUrlByPlaceholder } from '@/lib/payload'
import type { ProductVariant } from '@/payload-types'

import type { BlockProps } from '../types'
import { ArrowButton } from './ArrowButton'
import { REVEAL_BOTTOM } from './attrs'
import { getOrderableProducts, productCardImage } from './data'
import { BEST_SELLERS_ARC, BEST_SELLERS_ORNAMENT } from './markup'

// The slide image's width per Swiper breakpoint, times 1.5 (see the Blade view).
const IMAGE_SIZES = '(min-width: 1920px) 665px, (min-width: 991px) 42vw, (min-width: 768px) 66vw, 125vw'
const VARIANT_ORDER: ProductVariant['type'][] = ['tray', 'kilogram', 'piece']

/** Port of page-blocks/home/best-sellers.blade.php + BestSellersBlock::renderData() (hero-modul-2). */
export async function HomeBestSellers({ block, ctx }: BlockProps<'homeBestSellers'>) {
  const { t, locale, settings } = ctx
  const orderUrl = (await pageUrlByPlaceholder('pastry-order', locale)) || 'javascript:void(0);'
  const chosen = (block.product_ids ?? []).map((p) => (typeof p === 'object' ? p.id : p)).filter(Boolean)
  const all = await getOrderableProducts(locale)

  let products = all
    .filter((product) => (chosen.length ? chosen.includes(product.id) : product.isBestSeller))
    .map((product) => {
      const variants = product.activeVariants
      const weights = variants
        .filter((v) => v.type !== 'piece')
        .map((v) => v.weight)
        .filter((w): w is number => typeof w === 'number')
      const types = VARIANT_ORDER.filter((type) => variants.some((v) => v.type === type))
      return {
        name: product.name,
        price: formatPrice(Math.min(...variants.map((v) => Number(v.price)))),
        details: [
          ...(weights.length
            ? [t(':weight KG', { weight: [...new Set([Math.min(...weights), Math.max(...weights)])].map(formatWeight).join(' – ') })]
            : []),
          ...types.map((type) => (type === 'tray' ? t('Tepsi') : type === 'kilogram' ? t('Kilo') : t('Adet Olarak'))),
        ],
        ...productCardImage(product, settings),
        url: orderUrl,
      }
    })

  // The slider loops with centred slides at up to 3.2 per view, which needs about 8 slides.
  while (products.length && products.length < 8) products = [...products, ...products]

  // Below `lg` the first product is the LCP: fetched from the head (media-limited) as before.
  const first = products[0]
  if (first?.image) {
    preload(first.image, {
      as: 'image',
      ...(first.srcset ? { imageSrcSet: first.srcset, imageSizes: IMAGE_SIZES } : {}),
      media: '(max-width: 1279px)',
      fetchPriority: 'high',
    })
  }

  const button = block.button
  return (
    <section className="relative py-from-30 py-to-80 bg-secondary overflow-clip">
      <div className="container max-sm:px-20">
        <div data-animate="toggle once threshold:0.1" {...REVEAL_BOTTOM} className="wrapper flex-center relative pb-15">
          <div className="relative">
            <div
              className="flex items-center justify-end lg:translate-y-[40%] lg:translate-x-[15%] max-lg:hidden"
              aria-hidden="true"
              dangerouslySetInnerHTML={{ __html: BEST_SELLERS_ORNAMENT }}
            />
            {block.title ? (
              <h2 className="text-from-30 text-to-100 text-[#2C2829] text-center font-secondary italic leading-[120%] tracking-[-5px] max-2xl:tracking-[-3px] max-xl:tracking-[-2px] max-lg:tracking-[-1px] max-md:tracking-[-0.5px] md:max-w-[max(550px,7.9em)]">
                {block.title}
              </h2>
            ) : null}
          </div>
        </div>
        <div data-animate="toggle once threshold:0.1" {...REVEAL_BOTTOM} className="wrapper flex-center gap-20 relative">
          <div
            className="absolute left-1/2 -translate-x-1/2 bottom-[-120px] max-lg:hidden"
            aria-hidden="true"
            dangerouslySetInnerHTML={{ __html: BEST_SELLERS_ARC }}
          />
          {(['prev', 'next'] as const).map((direction) => (
            <ArrowButton
              key={direction}
              className={`swiperPastryHome-${direction}`}
              label={direction === 'prev' ? t('Önceki') : t('Sonraki')}
              rotation={direction === 'prev' ? 'rotate-90' : '-rotate-90'}
              ring="border-primary/30"
              outerClassName="outer stroke-primary duration-500 md:group-hover/button:[stroke-dashoffset:0]!"
              iconColor="text-primary"
              background="bg-secondary"
            />
          ))}
        </div>
        <div className="wrapper py-from-15 py-to-45">
          <div className="swiperPastryHome">
            <div className="swiper-wrapper">
              {products.map((product, i) => (
                <div key={i} className="swiper-slide group">
                  <a
                    href={product.url}
                    title={product.name}
                    className="group/item item p-from-12 p-to-20 pb-from-20 pb-to-30 flex h-full flex-col items-center gap-from-15 gap-to-20 bg-[#F3E8DA] rounded-[20px] md:group-odd:translate-y-30 duration-500"
                  >
                    <div className="relative w-full">
                      <div className="relative aspect-square w-full overflow-hidden rounded-[14px] bg-black/5">
                        <img
                          className="size-full object-cover duration-700 md:group-hover/item:scale-105"
                          width="330"
                          height="330"
                          src={product.image}
                          {...(product.srcset ? { srcSet: product.srcset, sizes: IMAGE_SIZES } : {})}
                          alt={product.name}
                          loading="lazy"
                        />
                        <div className="absolute bottom-12 left-12 h-from-36 h-to-44 flex-center gap-5 rounded-full bg-white px-from-14 px-to-20 text-from-13 text-to-15 font-medium text-black/50 shadow-[0_4px_14px_rgba(0,0,0,0.12)]">
                          {t('Başlangıç')}: <strong className="font-bold text-black">{product.price}</strong>
                        </div>
                      </div>
                      <div className="absolute -top-10 -right-8 lg:-top-16 lg:-right-12 size-from-70 size-to-110 pointer-events-none" aria-hidden="true">
                        <img
                          className="full-contain drop-shadow-[0_6px_10px_rgba(0,0,0,0.15)]"
                          width="140"
                          height="140"
                          src="/assets/image/about/fav.webp"
                          alt=""
                          loading="lazy"
                        />
                      </div>
                    </div>
                    <div className="flex-center flex-col gap-10 w-full px-10 text-center">
                      <h3 className="text-from-18 text-to-24 text-black font-bold leading-tight tracking-[-0.8px] max-md:tracking-[-0.5px]">{product.name}</h3>
                      <ul className="flex flex-wrap justify-center gap-6">
                        {product.details.map((detail, j) => (
                          <li key={j} className="rounded-full border border-black/10 px-12 py-4 text-[13px] font-medium text-black/60">
                            {detail}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
        {buttonVisible(button) ? (
          <div className="wrapper py-from-20 py-to-60 flex-center">
            <a
              href={buttonHref(button)}
              target={button.target ?? '_self'}
              className="relative block cursor-pointer group/button h-50 bg-primary border-3 border-black/10 z-10 w-fit rounded-full max-md:px-20 overflow-hidden isolate gap-from-12 gap-to-24 max-md:w-fit"
            >
              <div className="flex-center gap-from-14 gap-to-26 rounded-full h-full px-20 transform transition-all duration-350 ease-gsap-power2-in-out md:group-hover/button:-translate-y-full">
                <span className="text-from-14 text-to-16 text-white font-bold md:group-hover/button:-translate-y-full delay-200 duration-200">{button.text}</span>
              </div>
              <div
                className="absolute inset-0 flex-center gap-from-14 gap-to-26 rounded-full transform bg-white translate-y-[120%] max-md:hidden transition-all md:group-hover/button:ease-gsap-power2-in-out duration-350 group-hover/button:translate-y-0"
                aria-hidden="true"
              >
                <span className="text-from-14 text-to-16 text-primary font-bold translate-y-[120%] md:group-hover/button:translate-y-0 delay-200 duration-200">{button.text}</span>
              </div>
            </a>
          </div>
        ) : null}
      </div>
    </section>
  )
}
