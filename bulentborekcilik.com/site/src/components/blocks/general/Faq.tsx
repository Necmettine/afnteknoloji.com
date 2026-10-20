import { createHash } from 'node:crypto'

import { Highlight } from '@/components/ui/Highlight'

import type { BlockProps } from '../types'
import { Nl2br, filled, reveal } from './shared'

/** Port of components/page-blocks/general/faq.blade.php: the prototype's accordion (data-click-trigger in interaction.js). */
export function Faq({ block }: BlockProps<'generalFaq'>) {
  const items = (block.items ?? []).filter((item) => filled(item.question))
  if (!items.length) return null
  // Scoped so two FAQ blocks on one page do not open each other's answers.
  const group = 'faq-' + createHash('md5').update(JSON.stringify(items.map(({ question, answer }) => [question, answer]))).digest('hex').slice(0, 8)
  // The old view's inline onclick; React drops on* string attributes, so Alpine (x-data on <body>) runs it.
  const close = `document.querySelectorAll('[data-click-group=${group}]').forEach((el) => el.classList.remove('toggle')); document.body.classList.remove('overflow-hidden')`

  return (
    <section className="relative py-from-30 py-to-80 bg-secondary">
      <div className="container max-sm:px-20">
        {(filled(block.title) || filled(block.text)) && (
          <div {...reveal} className="wrapper flex-center text-center pb-from-15 pb-to-45 border-b border-black/12">
            <div className="prose [&_h2_strong]:text-primary [&_h2_strong]:font-normal [&_h2]:font-secondary">
              {filled(block.title) && (
                <h2>
                  {/* **text** is the orange part. */}
                  <Highlight text={block.title} render={(part) => <strong>{part}</strong>} />
                </h2>
              )}
              {filled(block.text) && <p>{block.text}</p>}
            </div>
          </div>
        )}
        <div {...reveal} className="wrapper">
          <div className="flex w-full flex-col items-start">
            {items.map((item, i) => (
              <div key={item.id ?? i} className="w-full">
                <div
                  data-click-trigger={`${group}-${i}`}
                  data-click-args="self target always-open group"
                  data-click-group={group}
                  className={`toggle:grid-rows-[0fr] toggle:opacity-0 grid cursor-pointer grid-rows-[1fr] duration-500${i === 0 ? ' toggle' : ''}`}
                >
                  <div className="overflow-hidden">
                    <div className="flex items-center w-full border-b border-black/20 px-from-12 px-to-20 py-from-15 py-to-30 duration-500 gap-from-15 gap-to-30">
                      <div className="size-from-30 size-to-60 relative flex items-center justify-center rounded-full duration-500 bg-[#CDCFD1] shrink-0">
                        <span className="absolute top-1/2 left-1/2 block size-12 h-3 -translate-x-1/2 -translate-y-1/2 bg-black duration-500 max-lg:w-15 max-md:w-16 max-sm:w-15"></span>
                        <span className="group-toggle:rotate-0 absolute top-1/2 left-1/2 block size-12 h-3 -translate-x-1/2 -translate-y-1/2 rotate-90 bg-black duration-500 max-lg:w-15 max-md:w-16 max-sm:w-15"></span>
                      </div>
                      <h3 className="text-from-16 text-to-32 text-black font-secondary italic">{item.question}</h3>
                    </div>
                  </div>
                </div>
                <div
                  data-click-target={`${group}-${i}`}
                  data-click-group={group}
                  className={`toggle:grid-rows-[1fr] toggle:opacity-100 relative z-20 grid grid-rows-[0fr] opacity-0 duration-700${i === 0 ? ' toggle' : ''}`}
                >
                  <div className="overflow-hidden">
                    <div className="px-from-12 px-to-20 py-from-15 py-to-30 border-b border-black/20 max-md:p-12">
                      <div className="flex items-start justify-start gap-from-15 gap-to-30 max-md:items-start">
                        <div {...{ 'x-on:click': close }} className="size-from-30 size-to-60 bg-primary relative flex shrink-0 cursor-pointer items-center justify-center rounded-full duration-500">
                          <span className="absolute top-1/2 left-1/2 block size-20 h-3 -translate-x-1/2 -translate-y-1/2 bg-white duration-500 max-lg:w-15 max-md:w-16 max-sm:w-15"></span>
                        </div>
                        <div className="flex min-w-0 flex-1 items-center max-md:flex-col max-md:items-start">
                          <div className="gap-from-12 gap-to-27 flex flex-col items-start max-md:px-0">
                            <div className="text-from-16 text-to-32 text-black font-secondary italic">{item.question}</div>
                            <div className="text-from-14 text-to-18 text-black/80 tracking-[0.3px]">
                              <Nl2br text={item.answer} />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
