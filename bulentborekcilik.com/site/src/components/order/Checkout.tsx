'use client'

import { useEffect, useRef, useState, type FormEvent } from 'react'

import type { Honeypot } from '@/components/forms/guard'
import { Acceptance, FieldError, NoticeTrigger, SearchableSelect, TextArea, TextInput } from '@/components/forms/ui'
import { FormHeading } from '@/components/forms/FormHeading'
import { Media, type MediaValue } from '@/components/ui/Media'
import type { CartState } from '@/lib/cart'
import { formatPrice } from '@/lib/format'
import type { Locale } from '@/lib/i18n'

import { announce, CART_EVENT, setCartQuantity, type CartUpdatedDetail } from './cartClient'
import type { DealerCard } from './locations'

export type CheckoutStrings = {
  fields: Record<'name' | 'email' | 'phone' | 'address' | 'province' | 'district' | 'message', string>
  placeholders: Record<'name' | 'email' | 'phone' | 'address' | 'province' | 'district' | 'districtFirst' | 'message', string>
  search: string
  noResults: string
  chooseDealer: string
  noDealer: string
  franchising: string
  /** "Evet, Bülent Börek'ten :link hakkında..." with :link left in */
  consent: string
  consentLink: string
  submit: string
  lock: string
  emptyTitle: string
  emptyText: string
  browse: string
  cart: string
  /** ":count Ürün" with :count left in */
  items: string
  remove: string
  decrease: string
  increase: string
  quantity: string
  deposit: string
  subtotal: string
  depositTotal: string
  total: string
}

type Props = {
  locale: Locale
  title?: string | null
  text?: string | null
  initial: CartState
  places: Record<string, string[]>
  strings: CheckoutStrings
  franchisingUrl: string | null
  orderPageUrl: string | null
  honeypot: Honeypot
  fallbackMedia?: MediaValue
}

const EMPTY = { name: '', email: '', phone: '', address: '', province: '', district: '', dealer_id: '', message: '', consent: false }
type Data = typeof EMPTY

const MAX = 99

/**
 * Port of livewire/order/checkout.blade.php (App\Livewire\Order\Checkout): the cart with its
 * quantities and totals beside the "Siparişi Tamamlayın" form. The customer picks a province and
 * a district; the active dealers there are offered as cards, and one must be chosen. A district
 * with no dealer offers the franchising page instead. Everything the Livewire round trips did is
 * a fetch to /api-site/cart or /api-site/order here; the markup is the view's.
 */
export function Checkout({ locale, title, text, initial, places, strings: s, franchisingUrl, orderPageUrl, honeypot, fallbackMedia }: Props) {
  const [cart, setCart] = useState<CartState>(initial)
  const [data, setData] = useState<Data>(EMPTY)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [dealers, setDealers] = useState<DealerCard[]>([])
  const [submitting, setSubmitting] = useState(false)
  const formRef = useRef<HTMLFormElement>(null)

  const lines = cart.lines
  const isEmpty = lines.length === 0
  const districtChosen = data.district !== ''

  // #[On('cart-updated')]
  useEffect(() => {
    const onUpdate = (event: Event) => {
      const detail = (event as CustomEvent<CartUpdatedDetail>).detail
      if (detail?.lines) setCart(detail)
    }
    window.addEventListener(CART_EVENT, onUpdate)
    return () => window.removeEventListener(CART_EVENT, onUpdate)
  }, [])

  // Checkout::dealers(), refreshed when the district changes.
  useEffect(() => {
    if (!data.province || !data.district) {
      setDealers([])
      return
    }
    let alive = true
    const q = new URLSearchParams({ province: data.province, district: data.district, locale })
    fetch(`/api-site/order?${q}`, { cache: 'no-store' })
      .then((r) => r.json())
      .then((r: { dealers: DealerCard[] }) => alive && setDealers(r.dealers ?? []))
      .catch(() => alive && setDealers([]))
    return () => {
      alive = false
    }
  }, [data.province, data.district, locale])

  const set = <K extends keyof Data>(key: K, value: Data[K]) => setData((d) => ({ ...d, [key]: value }))

  const updateQuantity = (variantId: number, quantity: number) => {
    if (!lines.some((l) => l.variantId === variantId)) return
    setCartQuantity(locale, variantId, Math.min(Math.max(quantity, 0), MAX))
      .then(setCart)
      .catch(() => {})
  }

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    if (submitting) return
    setSubmitting(true)
    try {
      const fields = Object.fromEntries(new FormData(formRef.current!).entries())
      const res = await fetch('/api-site/order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          locale,
          url: window.location.href.split('?')[0],
          data,
          honeypot: { [honeypot.nameField]: fields[honeypot.nameField] ?? '', valid_from: fields.valid_from ?? '' },
        }),
      })
      const result = await res.json().catch(() => ({}))
      if (res.status === 422) {
        setErrors(result.errors ?? {})
        return
      }
      if (res.status === 429) {
        setErrors({})
        if (result.toast) window.dispatchEvent(new CustomEvent('form.error', { detail: result.toast }))
        return
      }
      if (!res.ok || result.ignored) return
      setData(EMPTY)
      setErrors({})
      const empty: CartState = { lines: [], count: 0, subtotal: 0, depositTotal: 0, total: 0 }
      setCart(empty)
      announce(empty)
      if (result.toast) window.dispatchEvent(new CustomEvent('form.success', { detail: result.toast }))
    } finally {
      setSubmitting(false)
    }
  }

  const [consentBefore, consentAfter] = s.consent.split(':link')
  const provinceOptions = Object.keys(places).map((name) => ({ value: name, label: name }))
  const districtOptions = (places[data.province] ?? []).map((name) => ({ value: name, label: name }))

  return (
    <div className="wrapper grid grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] max-lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] gap-from-20 gap-to-80 items-start max-md:grid-cols-1 max-md:flex max-md:flex-col-reverse">
      <div className="sticky sticky-item relative w-full">
        <form ref={formRef} onSubmit={submit} action="#" method="post" inert={isEmpty} className={isEmpty ? 'duration-500 opacity-40' : 'duration-500'}>
          <div id={`${honeypot.nameField}_wrap`} style={{ display: 'none' }} aria-hidden="true">
            <input id={honeypot.nameField} name={honeypot.nameField} type="text" defaultValue="" autoComplete="nope" tabIndex={-1} />
            <input name="valid_from" type="text" defaultValue={honeypot.validFrom} autoComplete="off" tabIndex={-1} />
          </div>

          <FormHeading title={title} text={text} />

          <div className="grid grid-cols-2 gap-16 max-sm:grid-cols-1">
            <TextInput id="field-data-name" name="data.name" label={s.fields.name} placeholder={s.placeholders.name} variant="light" className="sm:col-span-1" value={data.name} onChange={(v) => set('name', v)} error={errors['data.name']} />
            <TextInput id="field-data-email" name="data.email" type="email" label={s.fields.email} placeholder={s.placeholders.email} variant="light" className="sm:col-span-1" value={data.email} onChange={(v) => set('email', v)} error={errors['data.email']} />
            <TextInput id="field-data-phone" name="data.phone" type="tel" label={s.fields.phone} placeholder={s.placeholders.phone} variant="light" className="sm:col-span-1" value={data.phone} onChange={(v) => set('phone', v)} error={errors['data.phone']} />
            <TextInput id="field-data-address" name="data.address" label={s.fields.address} placeholder={s.placeholders.address} variant="light" className="sm:col-span-1" value={data.address} onChange={(v) => set('address', v)} error={errors['data.address']} />

            <SearchableSelect
              id="field-data-province"
              name="data.province"
              label={s.fields.province}
              placeholder={s.placeholders.province}
              options={provinceOptions}
              variant="light"
              className="sm:col-span-2"
              searchPlaceholder={s.search}
              emptyText={s.noResults}
              value={data.province}
              onChange={(v) => setData((d) => ({ ...d, province: v, district: '', dealer_id: '' }))}
              error={errors['data.province']}
            />
            <SearchableSelect
              key={`district-${data.province}`}
              id="field-data-district"
              name="data.district"
              label={s.fields.district}
              placeholder={data.province ? s.placeholders.district : s.placeholders.districtFirst}
              options={districtOptions}
              disabled={!data.province}
              variant="light"
              className="sm:col-span-2"
              searchPlaceholder={s.search}
              emptyText={s.noResults}
              value={data.district}
              onChange={(v) => setData((d) => ({ ...d, district: v, dealer_id: '' }))}
              error={errors['data.district']}
            />

            {districtChosen ? (
              dealers.length > 0 ? (
                // The dealers of the chosen district: the one picked delivers the order.
                <fieldset className="col-span-2 max-sm:col-span-1 flex flex-col gap-10">
                  <legend className="text-[14px] text-black/60 font-semibold pb-10">{s.chooseDealer}</legend>
                  {dealers.map((dealer) => (
                    <label
                      key={dealer.id}
                      className="group/dealer relative flex items-center gap-15 p-from-12 p-to-16 rounded-[10px] border border-black/20 bg-[#F9F6F2] cursor-pointer duration-300 md:hover:border-primary md:hover:bg-white has-checked:border-primary has-checked:bg-white has-checked:[box-shadow:0_10px_30px_rgba(242,112,7,0.12)]"
                    >
                      <input
                        type="radio"
                        value={dealer.id}
                        checked={data.dealer_id === String(dealer.id)}
                        onChange={() => set('dealer_id', String(dealer.id))}
                        className="peer sr-only"
                      />
                      <span
                        className="relative size-20 shrink-0 rounded-full border border-black/30 bg-white duration-300 peer-checked:border-primary before:absolute-center before:size-10 before:rounded-full before:bg-primary before:scale-0 before:duration-300 peer-checked:before:scale-100"
                        aria-hidden="true"
                      ></span>
                      <span className="image size-from-48 size-to-64 shrink-0 rounded-[8px] overflow-hidden">
                        <img
                          className="full-cover"
                          src={dealer.image}
                          {...(dealer.srcset ? { srcSet: dealer.srcset, sizes: '96px' } : {})}
                          alt=""
                          width="64"
                          height="64"
                          loading="lazy"
                        />
                      </span>
                      <span className="flex flex-col gap-4 min-w-0">
                        <span className="text-from-15 text-to-17 text-black font-secondary italic leading-tight">{dealer.name}</span>
                        {dealer.address ? <span className="text-[13px] text-black/55 leading-snug line-clamp-2">{dealer.address}</span> : null}
                        {dealer.phone ? <span className="text-[13px] text-black/55">{dealer.phone}</span> : null}
                      </span>
                    </label>
                  ))}
                  <FieldError message={errors['data.dealer_id']} className="px-0!" />
                </fieldset>
              ) : (
                // No dealer here yet: the district is an opening, so the franchising page is offered instead.
                <div className="col-span-2 max-sm:col-span-1 flex flex-col gap-10">
                  <p className="text-[14px] text-black/60 font-medium">{s.noDealer}</p>
                  {franchisingUrl ? (
                    <a
                      href={franchisingUrl}
                      className="relative block cursor-pointer group/button bg-primary border-2 border-white md:hover:border-primary [box-shadow:2px_2px_0_0_#FFF] z-10 w-full rounded-full overflow-hidden isolate duration-350"
                    >
                      <div className="flex-center gap-from-14 gap-to-26 rounded-full h-55 max-md:h-50 max-sm:h-45 px-20 transform transition-all duration-350 ease-gsap-power2-in-out md:group-hover/button:-translate-y-full">
                        <span className="text-from-14 text-to-20 text-white font-medium md:group-hover/button:-translate-y-full delay-200 duration-200">{s.franchising}</span>
                      </div>
                      <div
                        className="absolute inset-0 flex-center gap-from-14 gap-to-26 rounded-full transform bg-white translate-y-[120%] max-md:hidden transition-all md:group-hover/button:ease-gsap-power2-in-out duration-350 group-hover/button:translate-y-0"
                        aria-hidden="true"
                      >
                        <span className="text-from-14 text-to-20 text-primary font-medium translate-y-[120%] md:group-hover/button:translate-y-0 delay-200 duration-200">{s.franchising}</span>
                      </div>
                    </a>
                  ) : null}
                </div>
              )
            ) : null}

            <TextArea
              id="field-data-message"
              name="data.message"
              label={s.fields.message}
              placeholder={s.placeholders.message}
              variant="light"
              className="col-span-2 max-sm:col-span-1"
              value={data.message}
              onChange={(v) => set('message', v)}
              error={errors['data.message']}
            />

            <Acceptance id="field-data-consent" name="data.consent" variant="light" className="col-span-2 max-sm:col-span-1" checked={data.consent} onChange={(v) => set('consent', v)} error={errors['data.consent']}>
              {consentBefore}
              <NoticeTrigger target="gdpr" value={s.consentLink} variant="light" />
              {consentAfter}
            </Acceptance>

            <FieldError message={errors.cart} className="col-span-2 px-0!" />

            {districtChosen && dealers.length === 0 ? null : (
              <div className="item group/item send-button relative z-2 col-span-2 max-sm:col-span-1 w-full">
                <div className="button-field size-full max-sm:justify-start">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="relative block cursor-pointer group/button bg-primary border-2 border-white md:hover:border-primary [box-shadow:2px_2px_0_0_#FFF] z-10 w-full rounded-full max-md:px-20 overflow-hidden isolate gap-from-12 gap-to-24 max-md:w-fit duration-350 disabled:opacity-60"
                  >
                    <div className="flex-center gap-from-14 gap-to-26 rounded-full h-55 max-md:h-50 max-sm:h-45 px-20 transform transition-all duration-350 ease-gsap-power2-in-out md:group-hover/button:-translate-y-full">
                      <span className="text-from-14 text-to-20 text-white font-medium md:group-hover/button:-translate-y-full delay-200 duration-200">{s.submit}</span>
                    </div>
                    <div
                      className="absolute inset-0 flex-center gap-from-14 gap-to-26 rounded-full transform bg-white translate-y-[120%] max-md:hidden transition-all md:group-hover/button:ease-gsap-power2-in-out duration-350 group-hover/button:translate-y-0"
                      aria-hidden="true"
                    >
                      <span className="text-from-14 text-to-20 text-primary font-medium translate-y-[120%] md:group-hover/button:translate-y-0 delay-200 duration-200">{s.submit}</span>
                    </div>
                  </button>
                </div>
              </div>
            )}
          </div>
        </form>

        {isEmpty ? (
          // The WordPress site's lock: the form waits for something in the cart.
          <div className="absolute inset-0 z-10 flex-center p-20">
            <div className="flex items-center gap-12 bg-white rounded-full px-24 py-14 [box-shadow:0_16px_40px_rgba(0,0,0,0.12)]">
              <i className="icon-arrow-right flex-center text-primary text-[14px] rotate-90 max-md:-rotate-90" aria-hidden="true"></i>
              <span className="text-[15px] text-black font-semibold">{s.lock}</span>
            </div>
          </div>
        ) : null}
      </div>

      <div className="flex flex-col items-start w-full gap-from-20 gap-to-40">
        {isEmpty ? (
          <div className="bg-white rounded-[20px] max-md:rounded-[15px] p-from-20 p-to-40 w-full flex flex-col items-start gap-16">
            <div className="text-from-18 text-to-26 text-black font-semibold tracking-[-0.6px]">{s.emptyTitle}</div>
            <p className="text-[15px] text-black/50 font-medium">{s.emptyText}</p>
            {orderPageUrl ? (
              <a
                href={orderPageUrl}
                className="text-[14px] flex-center bg-primary text-white border border-primary md:hover:bg-white md:hover:text-primary rounded-full h-52 max-md:h-46 px-30 max-lg:px-20 duration-500 font-bold tracking-[-0.12px] uppercase"
              >
                {s.browse}
              </a>
            ) : null}
          </div>
        ) : (
          // The cart and its totals in one card: each line with its own quantity, then the sums.
          <div className="flex w-full flex-col gap-from-16 gap-to-24 rounded-[20px] bg-white p-from-16 p-to-28 max-md:rounded-[15px]">
            <div className="flex-between gap-12">
              <div className="text-from-18 text-to-24 font-bold tracking-[-0.6px] text-black">{s.cart}</div>
              <span className="rounded-full bg-[#F8F5F1] px-12 py-5 text-[13px] font-semibold text-black/60">{s.items.replaceAll(':count', String(cart.count))}</span>
            </div>

            <ul className="flex flex-col divide-y divide-black/8">
              {lines.map((line) => (
                <li key={line.variantId} className="flex gap-from-12 gap-to-16 py-from-14 py-to-18 first:pt-0">
                  <div className="size-from-72 size-to-96 shrink-0 overflow-hidden rounded-[12px] bg-[#F8F5F1]">
                    <Media media={line.image} fallbackMedia={fallbackMedia} alt={line.productName} className="size-full object-cover" width="96" height="96" loading="lazy" />
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col gap-8">
                    <div className="flex items-start justify-between gap-10">
                      <div className="flex min-w-0 flex-col gap-3">
                        <span className="text-from-15 text-to-17 font-bold leading-tight tracking-[-0.3px] text-black">{line.productName}</span>
                        <span className="text-[13px] font-medium text-black/50">{[line.label, line.portion].filter(Boolean).join(' · ')}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => updateQuantity(line.variantId, 0)}
                        aria-label={s.remove}
                        className="flex-center size-30 shrink-0 cursor-pointer rounded-full text-black/35 duration-300 md:hover:bg-[#F8F5F1] md:hover:text-primary"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" width="14" height="14" aria-hidden="true">
                          <path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                        </svg>
                      </button>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-6">
                      <div className="stepper flex h-38 items-center gap-2 rounded-full bg-[#F8F5F1] p-4">
                        <button
                          type="button"
                          aria-label={s.decrease}
                          onClick={() => updateQuantity(line.variantId, line.quantity - 1)}
                          className="stepper-btn flex-center size-30 shrink-0 cursor-pointer rounded-full bg-white text-primary duration-300 md:hover:bg-primary md:hover:text-white"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" width="14" height="14" aria-hidden="true">
                            <rect x="4" y="9" width="12" height="2" rx="1" fill="currentColor" />
                          </svg>
                        </button>
                        <input
                          key={`${line.variantId}-${line.quantity}`}
                          type="number"
                          aria-label={s.quantity}
                          className="stepper-input w-30 bg-transparent text-center text-[15px] font-bold text-black [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                          defaultValue={line.quantity}
                          min="0"
                          max={MAX}
                          onBlur={(e) => {
                            const value = parseInt(e.target.value) || 0
                            if (value !== line.quantity) updateQuantity(line.variantId, value)
                          }}
                          onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), e.currentTarget.blur())}
                        />
                        <button
                          type="button"
                          aria-label={s.increase}
                          onClick={() => updateQuantity(line.variantId, line.quantity + 1)}
                          className="stepper-btn flex-center size-30 shrink-0 cursor-pointer rounded-full bg-white text-primary duration-300 md:hover:bg-primary md:hover:text-white"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" width="14" height="14" aria-hidden="true">
                            <rect x="4" y="9" width="12" height="2" rx="1" fill="currentColor" />
                            <rect x="9" y="4" width="2" height="12" rx="1" fill="currentColor" />
                          </svg>
                        </button>
                      </div>
                      <div className="flex flex-col items-end">
                        <span className="text-from-16 text-to-18 font-bold tracking-[-0.4px] text-black">{formatPrice(line.total)}</span>
                        {line.deposit > 0 ? (
                          <span className="text-[12px] font-medium text-black/45">
                            + {s.deposit} {formatPrice(line.depositTotal)}
                          </span>
                        ) : null}
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <div className="flex flex-col gap-10 rounded-[14px] bg-[#F8F5F1] p-from-14 p-to-20">
              <div className="flex-between gap-12 text-[15px] font-medium text-black/60">
                <span>{s.subtotal}</span>
                <span className="font-semibold text-black">{formatPrice(cart.subtotal)}</span>
              </div>
              {cart.depositTotal > 0 ? (
                <div className="flex-between gap-12 text-[15px] font-medium text-black/60">
                  <span>{s.depositTotal}</span>
                  <span className="font-semibold text-black">{formatPrice(cart.depositTotal)}</span>
                </div>
              ) : null}
              <div className="flex-between gap-12 border-t border-black/10 pt-12">
                <span className="text-[16px] font-bold uppercase tracking-[-0.2px] text-black">{s.total}</span>
                <span className="text-from-22 text-to-30 font-bold tracking-[-0.8px] text-primary">{formatPrice(cart.subtotal + cart.depositTotal)}</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
