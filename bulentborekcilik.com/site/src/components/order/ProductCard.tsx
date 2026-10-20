'use client'

import { useState } from 'react'

import { Media, type MediaValue } from '@/components/ui/Media'
import type { CardProduct } from '@/lib/cart'
import { formatPrice } from '@/lib/format'
import type { Locale } from '@/lib/i18n'

import { addToCart } from './cartClient'

export type ProductCardLabels = {
  add: string
  adding: string
  added: string
  deposit: string
  weight: string
  decrease: string
  increase: string
  quantity: string
}

type Props = {
  product: CardProduct
  locale: Locale
  labels: ProductCardLabels
  fallbackMedia?: MediaValue
}

const MAX = 99

/**
 * Port of livewire/order/product-card.blade.php (App\Livewire\Order\ProductCard): the pastry
 * order page's card (also the cart page's suggestions): the picture with its badge, the
 * product's weights, the price and deposit, then the quantity and "SEPETE EKLE". The stepper
 * and the button states were Alpine; they are React state here. Only adding reaches the
 * server, which is where the price comes from.
 */
export function ProductCard({ product, locale, labels, fallbackMedia }: Props) {
  const [variantId, setVariantId] = useState(product.variants[0]?.id)
  const [qty, setQty] = useState<number | ''>(1)
  const [state, setState] = useState<'default' | 'loading' | 'added'>('default')

  const variant = product.variants.find((v) => v.id === variantId) ?? product.variants[0]
  if (!variant) return <div className="h-full"></div>

  const n = typeof qty === 'number' ? qty : 0

  const add = () => {
    if (state === 'loading') return
    setState('loading')
    addToCart(locale, variant.id, Math.max(1, n))
      .then(() => {
        setState('added')
        setQty(1)
        setTimeout(() => setState('default'), 1500)
      })
      .catch(() => setState('default'))
  }

  return (
    <div className="h-full">
      <div className="group/i item flex h-full flex-col gap-from-14 gap-to-20 rounded-[20px] bg-white p-from-12 p-to-16 pb-from-16 pb-to-24 max-md:rounded-[15px]">
        <div className="relative aspect-4/3 w-full overflow-hidden rounded-[14px] bg-[#F8F5F1]">
          {/* Keyed: lazysizes marks a loaded <img> done, so another weight's picture needs a fresh element. */}
          <Media
            key={variant.id}
            media={variant.image}
            fallbackMedia={fallbackMedia}
            alt={product.name}
            className="size-full object-cover duration-700 md:group-hover/i:scale-105"
            width="450"
            height="338"
            loading="lazy"
          />
          {product.badge ? (
            <div className="absolute top-12 left-12 flex-center h-32 rounded-full bg-white px-14 text-[13px] font-semibold tracking-[-0.2px] text-primary shadow-[0_4px_14px_rgba(0,0,0,0.12)]">
              {product.badge}
            </div>
          ) : null}
        </div>
        <div className="flex flex-1 flex-col gap-12 px-from-4 px-to-8">
          <div className="flex flex-col gap-4">
            <h3 className="text-from-18 text-to-24 font-bold leading-tight tracking-[-0.6px] text-black">{product.name}</h3>
            {variant.portion ? <div className="text-[14px] font-medium text-black/50">{variant.portion}</div> : null}
          </div>
          {product.variants.length > 1 ? (
            <div className="flex flex-wrap items-center gap-6" role="radiogroup" aria-label={labels.weight}>
              {product.variants.map((option) => {
                const selected = option.id === variant.id
                return (
                  <button
                    key={option.id}
                    type="button"
                    role="radio"
                    aria-checked={selected ? 'true' : 'false'}
                    onClick={() => setVariantId(option.id)}
                    className={
                      'h-34 px-14 rounded-full border text-[13px] font-semibold tracking-[-0.2px] cursor-pointer duration-300 ' +
                      (selected
                        ? 'bg-primary border-primary text-white'
                        : 'bg-[#F8F5F1] border-transparent text-black/60 md:hover:border-primary md:hover:text-primary')
                    }
                  >
                    {option.label}
                  </button>
                )
              })}
            </div>
          ) : (
            <div className="w-fit rounded-full bg-[#F8F5F1] px-14 py-6 text-[13px] font-semibold text-black/60">{variant.label}</div>
          )}
          {product.description ? <p className="text-[13px] font-medium leading-relaxed text-black/45">{product.description}</p> : null}
          <div className="mt-auto flex flex-wrap items-end justify-between gap-x-12 gap-y-4 border-t border-black/8 pt-from-12 pt-to-16">
            <span className="text-from-22 text-to-30 font-bold leading-none tracking-[-0.8px] text-black max-md:tracking-[-0.5px]">
              {formatPrice(variant.price)}
            </span>
            {variant.deposit > 0 ? (
              <span className="text-[13px] font-medium text-black/50">
                + {labels.deposit}: <strong className="font-bold text-black/80">{formatPrice(variant.deposit)}</strong>
              </span>
            ) : null}
          </div>
          <div className="flex items-center gap-10">
            <div className="stepper relative flex h-52 shrink-0 items-center gap-4 rounded-full bg-[#F8F5F1] p-6 max-md:h-46">
              <button
                type="button"
                aria-label={labels.decrease}
                className="stepper-btn flex-center size-40 max-md:size-34 shrink-0 cursor-pointer rounded-full border-none bg-white text-primary duration-300 md:hover:bg-primary md:hover:text-white disabled:pointer-events-none disabled:opacity-40 disabled:cursor-not-allowed"
                disabled={n <= 1}
                onClick={() => setQty(Math.max(1, n - 1))}
              >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
                  <rect x="4" y="9" width="12" height="2" rx="1" fill="currentColor" />
                </svg>
              </button>
              <input
                type="number"
                aria-label={labels.quantity}
                className="stepper-input w-36 bg-transparent [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none text-center text-[18px] font-bold text-black"
                min="1"
                max={MAX}
                value={qty}
                onChange={(e) => {
                  const value = parseFloat(e.target.value)
                  setQty(Number.isNaN(value) ? '' : value)
                }}
                onBlur={(e) => setQty(Math.min(MAX, Math.max(1, parseInt(e.target.value) || 1)))}
              />
              <button
                type="button"
                aria-label={labels.increase}
                className="stepper-btn flex-center size-40 max-md:size-34 shrink-0 cursor-pointer rounded-full border-none bg-white text-primary duration-300 md:hover:bg-primary md:hover:text-white disabled:pointer-events-none disabled:opacity-40 disabled:cursor-not-allowed"
                disabled={n >= MAX}
                onClick={() => setQty(Math.min(MAX, n + 1))}
              >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
                  <rect x="4" y="9" width="12" height="2" rx="1" fill="currentColor" />
                  <rect x="9" y="4" width="2" height="12" rx="1" fill="currentColor" />
                </svg>
              </button>
            </div>
            <button
              type="button"
              className={
                'cart-button h-52 min-w-0 flex-1 cursor-pointer rounded-full border-2 border-primary bg-primary px-15 text-[14px] font-bold tracking-[-0.12px] text-white uppercase duration-500 md:hover:bg-white md:hover:text-primary max-md:h-46 [&.added]:bg-white [&.added]:text-primary' +
                (state === 'added' ? ' added' : '')
              }
              disabled={state === 'loading'}
              onClick={add}
            >
              <span className="cart-button-text">
                {state === 'loading' ? labels.adding : state === 'added' ? labels.added : labels.add}
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
