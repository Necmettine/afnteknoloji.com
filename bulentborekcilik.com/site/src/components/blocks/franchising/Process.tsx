import { Media } from '@/components/ui/Media'

import type { BlockProps } from '../types'
import { filled, pad2, reveal } from '../general/shared'
import { ProcessArrow } from './ProcessArrow'

/** Port of components/page-blocks/franchising/process.blade.php: "Süreçlerimiz" (.historySwiperThumb / .historySwiperText in interaction.js). */
export function Process({ block, ctx }: BlockProps<'franchisingProcess'>) {
  const steps = (block.steps ?? []).filter((step) => filled(step.title))
  if (!steps.length) return null
  const { t } = ctx

  return (
    <section className="relative py-from-30 py-to-80 overflow-clip max-md:pt-15">
      <div {...reveal} className="wrapper flex-center flex-col gap-14 px-30 max-sm:px-20">
        {filled(block.title) && <h2 className="text-from-18 text-to-26 text-black font-secondary italic tracking-[-1px] max-md:tracking-[-0.5px]">{block.title}</h2>}
        <div className="relative h-72 w-1 bg-black/15 before:absolute before:top-0 before:left-1/2 before:-translate-x-1/2 before:size-10 before:rounded-full before:bg-primary after:absolute after:top-0 after:left-1/2 after:-translate-x-1/2 after:w-1 after:h-1/2 after:bg-primary"></div>
      </div>
      <div {...reveal} className="wrapper">
        <div className="historySwiperThumb relative">
          <div className="absolute top-0 left-0 w-screen h-1 bg-[#E4E4E3] -z-1 pointer-events-none max-sm:hidden"></div>
          <div className="swiper-wrapper">
            {steps.map((step, i) => (
              <div key={step.id ?? i} className="swiper-slide group">
                <div className="flex pt-30 border-0 border-t-2 border-solid border-[#E4E4E3] group-[&.swiper-slide-thumb-active]:border-primary before:absolute before:-top-9 before:left-1/2 before:-translate-x-1/2 before:w-20 before:h-20 before:z-10 before:bg-[#E4E4E3] group-[&.swiper-slide-thumb-active]:before:bg-primary before:duration-450 before:p-10 before:rounded-full after:absolute after:top-[-19px] after:left-1/2 after:-translate-x-1/2 after:w-40 after:h-40 after:bg-white after:border-2 after:border-solid after:border-primary/0 group-[&.swiper-slide-thumb-active]:after:border-primary after:duration-450 after:rounded-full items-center justify-center cursor-pointer text-from-18 text-to-26 text-black/40 font-secondary italic duration-700 max-md:tracking-[-0.5px] tracking-[-1px]">
                  {pad2(i + 1)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="container max-sm:px-20">
        <div {...reveal} className="wrapper grid grid-cols-[minmax(0,1fr)_minmax(0,10fr)_minmax(0,1fr)] max-md:grid-cols-1 gap-from-20 gap-to-60 md:max-w-700 mx-auto items-center pt-from-20 pt-to-85">
          <div className="logo-hover max-md:hidden">
            <ProcessArrow direction="prev" t={t} />
          </div>
          <div className="relative overflow-clip pt-15 px-15 max-sm:px-10">
            <div className="historySwiperText relative z-3">
              <div className="swiper-wrapper">
                {steps.map((step, i) => (
                  <div key={step.id ?? i} className="swiper-slide group">
                    <div className="item flex-center flex-col gap-from-15 gap-to-30 opacity-0 translate-y-10 group-slide-active:opacity-100 group-slide-active:translate-y-0 group-slide-active:delay-500 duration-500">
                      {step.image ? (
                        <div className="image w-full h-250 max-md:aspect-10/6 max-md:h-auto">
                          <Media
                            media={step.image}
                            alt={step.title}
                            className="full-cover rounded-[30px] max-lg:rounded-[20px] max-md:rounded-[15px]"
                            width="387"
                            height="250"
                            loading="lazy"
                          />
                        </div>
                      ) : null}
                      <div className="flex-center flex-col text-center gap-7">
                        <h3 className="text-from-18 text-to-26 text-black font-secondary italic tracking-[-1px] max-md:tracking-[-0.5px]">{step.title}</h3>
                        {filled(step.text) && <div className="text-[16px] text-black/70">{step.text}</div>}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="logo-hover max-md:hidden">
            <ProcessArrow direction="next" t={t} />
          </div>
        </div>
        <div className="wrapper flex-center gap-15 md:hidden pt-15">
          <ProcessArrow direction="prev" t={t} />
          <ProcessArrow direction="next" t={t} />
        </div>
      </div>
    </section>
  )
}
