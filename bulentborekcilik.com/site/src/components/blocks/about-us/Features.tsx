import { Media } from '@/components/ui/Media'

import { REVEAL_BOTTOM } from '../home/attrs'
import type { BlockProps } from '../types'

// The classes each look carries in the prototype, tilt included.
const STYLES = {
  primary: {
    card: 'md:rotate-4 md:mr-[-21px] border-white bg-primary max-md:rounded-[21px]',
    number: 'text-white/40',
    title: 'text-white',
    text: 'text-white/60',
  },
  dark: {
    card: 'md:ml-[-21px] md:mb-[-30px] md:-rotate-4 border-[#323232] bg-[#1E1E1E] max-md:rounded-[15px]',
    number: 'text-white/40',
    title: 'text-white',
    text: 'text-white/60',
  },
  light: {
    card: 'md:ml-[-21px] md:rotate-3 border-[#F5E6D8] bg-white max-md:rounded-[15px]',
    number: 'text-[#0B2347]/40',
    title: 'text-black',
    text: 'text-black/60',
  },
} as const

/** Port of page-blocks/about-us/features.blade.php: the three tilted feature cards. */
export function AboutUsFeatures({ block, ctx }: BlockProps<'aboutUsFeatures'>) {
  const cards = (block.cards ?? []).filter(Boolean)
  if (!cards.length) return null

  return (
    <section className="relative py-from-20 py-to-80 bg-secondary">
      <div className="container max-sm:px-20">
        <div data-animate="toggle once threshold:0.1" {...REVEAL_BOTTOM} className="wrapper flex-between max-md:flex-col max-md:gap-12">
          {cards.map((card, i) => {
            const style = STYLES[card.style as keyof typeof STYLES] ?? STYLES.primary
            return (
              <div
                key={card.id ?? i}
                className={`item flex flex-col items-start max-md:items-center max-md:text-center max-md:gap-15 w-full gap-from-30 gap-to-100 border-10 rounded-[30px] max-lg:rounded-[20px] p-from-20 p-to-50 relative ${style.card}`}
              >
                <div className={`absolute top-0 right-0 p-10 text-[14px] tracking-[-0.5px] ${style.number}`} aria-hidden="true">
                  {String(i + 1).padStart(2, '0')} .
                </div>
                <div className="image size-from-40 size-to-100">
                  <Media media={card.icon} fallbackMedia={ctx.settings.general?.defaultImage} alt="" className="full-contain" width="80" height="80" />
                </div>
                <div className="flex flex-col items-start max-md:items-center max-md:text-center max-md:gap-15 w-full gap-from-10 gap-to-16">
                  {card.title ? (
                    <h3 className={`split md:opacity-0 text-from-18 text-to-36 font-normal font-secondary italic tracking-[-1px] max-md:tracking-[-0.5px] ${style.title}`}>
                      {card.title}
                    </h3>
                  ) : null}
                  {card.text ? <div className={`split md:opacity-0 text-from-16 text-to-17 ${style.text}`}>{card.text}</div> : null}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
