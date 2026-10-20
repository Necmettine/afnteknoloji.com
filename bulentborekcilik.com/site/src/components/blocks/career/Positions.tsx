import { SiteForm } from '@/components/forms/SiteForm'
import { Media } from '@/components/ui/Media'

import type { BlockProps } from '../types'
import { filled, pad2, reveal } from '../general/shared'

/**
 * Port of components/page-blocks/career/positions.blade.php: career-section and position-section.
 * A card scrolls to the form and fills its position through the `form-builder:fill` event.
 */
export function Positions({ block, ctx }: BlockProps<'careerPositions'>) {
  const { t } = ctx
  const positions = (block.positions ?? []).filter((position) => filled(position.title))

  return (
    <>
      {/* With no open position the whole section goes, heading and spacing included; the form below keeps its own top padding. */}
      {positions.length > 0 && (
        <section className="career-section relative bg-secondary py-from-30 py-to-80 max-md:py-30 max-sm:py-20">
          <div className="container max-sm:px-20">
            {(filled(block.title) || filled(block.text)) && (
              <div className="wrapper flex-center text-center">
                <div className="prose [&_h2]:font-secondary">
                  {filled(block.title) && <h2 className="md:opacity-0 split">{block.title}</h2>}
                  {filled(block.text) && <p className="md:opacity-0 split">{block.text}</p>}
                </div>
              </div>
            )}
            <div x-data="" className="wrapper grid grid-cols-2 max-sm:grid-cols-1 gap-from-20 gap-to-80 pt-from-20 pt-to-60">
              {positions.map((position, i) => (
                <button
                  key={position.id ?? i}
                  type="button"
                  data-scroll=".position-section"
                  {...{ 'x-on:click': `$dispatch('form-builder:fill', { key: 'position', value: ${JSON.stringify(position.title)} })` }}
                  className="group/item relative cursor-pointer item p-from-20 p-to-60 pb-from-30 pb-to-80 bg-white rounded-[60px] max-xl:rounded-[45px] max-lg:rounded-[30px] max-md:rounded-[20px]"
                >
                  <div className="absolute-full rounded-[60px] max-xl:rounded-[45px] max-lg:rounded-[30px] max-md:rounded-[20px] bg-primary pointer-events-none max-md:hidden z-1 md:group-hover/item:-rotate-4 duration-500"></div>
                  <div className="absolute-full rounded-[60px] max-xl:rounded-[45px] max-lg:rounded-[30px] max-md:rounded-[20px] bg-white z-1 pointer-events-none max-md:hidden"></div>
                  <div className="text-from-16 text-to-20 text-black font-secondary italic flex items-center justify-end relative z-2">{pad2(i + 1)}</div>
                  <div className="flex-between gap-from-15 gap-to-30 relative z-2">
                    <div className="image size-from-30 size-to-60">
                      <img className="full-contain" width="60" height="60" src="/assets/image/certificate/career-icon.webp" alt="" />
                    </div>
                  </div>
                  <div className="my-from-15 my-to-30 w-full h-1 bg-[#B3B3B3] relative z-2"></div>
                  <div className="flex flex-col items-start gap-from-15 gap-to-30 relative z-2">
                    <div className="split md:opacity-0 text-from-18 text-to-30 text-black font-secondary italic">{position.title}</div>
                    {filled(position.description) && <div className="split md:opacity-0 text-from-16 text-to-18 text-black font-light text-start">{position.description}</div>}
                  </div>
                  <div className="relative block cursor-pointer group/button bg-white border-2 border-primary [box-shadow:2px_2px_0_0_#F27007] z-10 w-fit mt-from-15 mt-to-30 rounded-full overflow-hidden isolate gap-from-12 gap-to-24 max-w-210">
                    <div className="flex-center gap-from-14 gap-to-26 rounded-full h-55 max-md:h-50 max-sm:h-45 px-20 transform transition-all duration-350 ease-gsap-power2-in-out md:group-hover/item:-translate-y-full">
                      <span className="text-from-14 text-to-20 text-primary font-medium md:group-hover/item:-translate-y-full delay-200 duration-200">{t('Başvur')}</span>
                    </div>
                    <div className="absolute inset-0 flex-center gap-from-14 gap-to-26 rounded-full transform bg-primary translate-y-[120%] max-md:hidden transition-all md:group-hover/item:ease-gsap-power2-in-out duration-350 group-hover/item:translate-y-0">
                      <span className="text-from-14 text-to-20 text-white font-medium translate-y-[120%] md:group-hover/item:translate-y-0 delay-200 duration-200">{t('Başvur')}</span>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="position-section py-from-30 py-to-80 relative md:px-20 max-md:pb-0">
        <div className="container max-w-1650 max-sm:px-20 bg-[#FAF7F2] p-from-20 p-to-60 rounded-[40px] max-lg:rounded-[30px] max-md:rounded-none">
          <div
            {...reveal}
            className="wrapper gap-from-20 gap-to-80 grid grid-cols-[1.2fr_1fr] items-center max-md:flex max-md:grid-cols-1 max-md:flex-col-reverse toggle"
          >
            <div className="w-full">
              {(filled(block.form_title) || filled(block.form_text)) && (
                <div className="pb-from-15 pb-to-45 flex flex-col items-start gap-10">
                  {filled(block.form_title) && (
                    <div className="split md:opacity-0 text-from-28 text-to-52 leading-[1.2] font-normal font-secondary tracking-[-1.7px] text-black max-lg:tracking-[-1px] max-md:tracking-[-0.5px]">
                      {block.form_title}
                    </div>
                  )}
                  {filled(block.form_text) && <div className="split md:opacity-0 text-from-16 text-to-20 text-[#696963] font-light">{block.form_text}</div>}
                </div>
              )}
              {block.form_id ? (
                <SiteForm form={block.form_id} locale={ctx.locale} variant="outline" context={{ positions: positions.map((position) => position.title) }} />
              ) : null}
            </div>
            {block.image ? (
              <div {...reveal} className="image h-from-500 h-to-800 w-full max-md:aspect-10/6 max-md:h-auto max-sm:h-350">
                <Media
                  media={block.image}
                  alt=""
                  className="full-cover rounded-[40px] max-xl:rounded-[30px] max-lg:rounded-[20px] max-md:rounded-[15px]"
                  width="600"
                  height="800"
                  loading="lazy"
                />
              </div>
            ) : null}
          </div>
        </div>
      </section>
    </>
  )
}
