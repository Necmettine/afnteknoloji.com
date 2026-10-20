import { SiteForm } from '@/components/forms/SiteForm'

import type { BlockProps } from '../types'
import { filled } from '../general/shared'

/** Port of components/page-blocks/franchising/application-form.blade.php: the application form section (form variant `light`, country preset to tr). */
export function ApplicationForm({ block, ctx }: BlockProps<'franchisingApplicationForm'>) {
  return (
    <section className="relative py-from-20 py-to-60 md:px-20 max-md:pb-0">
      <div className="container bg-[#FAF7F2] py-from-20 py-to-60 rounded-[40px] max-xl:rounded-[30px] max-lg:rounded-[20px] max-md:rounded-none mx-auto">
        <div className="wrapper max-w-1000 mx-auto">
          {(filled(block.title) || filled(block.text)) && (
            <div className="flex-center flex-col gap-15 pb-from-20 pb-to-60 max-md:text-center">
              {filled(block.title) && (
                <div className="relative max-md:w-full">
                  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 max-md:w-fit w-full">
                    <div className="image w-full h-auto">
                      {/* line.png as lossless webp; assets/image/line.webp is a different (page hero) line. */}
                      <img className="full-contain" src="/assets/image/line-form.webp" alt="" />
                    </div>
                  </div>
                  <h2 className="text-from-24 text-to-60 text-[#3C3A39] relative z-2 text-center font-secondary italic tracking-[-2px] max-lg:tracking-[-1px] max-md:tracking-[-0.5px]">{block.title}</h2>
                </div>
              )}
              {filled(block.text) && <div className="text-from-16 text-to-18 text-black/50 md:max-w-675 text-center">{block.text}</div>}
            </div>
          )}
          {block.form_id ? <SiteForm form={block.form_id} locale={ctx.locale} variant="light" initial={{ country: 'tr' }} /> : null}
        </div>
      </div>
    </section>
  )
}
