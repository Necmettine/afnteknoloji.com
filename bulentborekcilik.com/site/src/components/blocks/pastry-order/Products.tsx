import { FormHeading } from '@/components/forms/FormHeading'
import { SiteForm } from '@/components/forms/SiteForm'
import { productCardLabels } from '@/components/order/labels'
import { ProductCard } from '@/components/order/ProductCard'
import { activeVariants, orderableProducts, TAB_LABELS, VARIANT_TYPES } from '@/lib/cart'

import type { BlockProps } from '../types'

/** data-animate + the non-standard `reveal` attribute the legacy animation script reads (spread: React prints unknown attributes as-is). */
const REVEAL = { 'data-animate': 'toggle once threshold:0.1', reveal: 'bottom' } as Record<string, string>

const TAB_CLASS =
  'pastry-tab text-[14px] text-black/50 max-sm:w-auto max-sm:shrink-0 md:hover:text-white border border-black/8 md:hover:border-primary toggle:border-primary rounded-full cursor-pointer md:hover:bg-primary toggle:bg-primary toggle:text-white h-52 max-md:h-46 px-30 max-lg:px-20 max-md:px-15 duration-500 font-bold tracking-[-0.12px] uppercase'

/** pastry-order.html's own script: a chosen tab slides into the middle of the scrolling tab bar on phones. */
const TAB_SCRIPT = `document.querySelectorAll('.pastry-tabs .pastry-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
        const container = tab.parentElement
        const offset = tab.getBoundingClientRect().left - container.getBoundingClientRect().left
        container.scrollTo({ left: container.scrollLeft + offset - container.offsetWidth / 2 + tab.offsetWidth / 2, behavior: 'smooth' })
    })
})`

/**
 * Port of page-blocks/pastry-order/products.blade.php (ProductsBlock): "Ürünlerimiz" with a tab per
 * kind of variant (tray, kilogram, piece) listing the products sold that way, and the
 * "KURUMSAL SİPARİŞ" tab with the corporate order form. The cards are the client ProductCard
 * (livewire.order.product-card).
 */
export async function Products({ block, ctx }: BlockProps<'pastryOrderProducts'>) {
  const { locale, t } = ctx
  const variants = await activeVariants(locale)
  const tabs = (
    await Promise.all(
      VARIANT_TYPES.map(async (type) => ({ type, label: t(TAB_LABELS[type]), products: await orderableProducts(locale, type, variants) })),
    )
  ).filter((tab) => tab.products.length > 0)
  const corporateIndex = tabs.length
  const labels = productCardLabels(t)
  const fallbackMedia = ctx.settings.general?.defaultImage

  return (
    <>
      <section className="relative bg-secondary md:px-20 pb-from-20 pb-to-60 max-md:py-0">
        <div className="container max-sm:px-20 bg-[#FAF7F2] max-md:py-15 rounded-[40px] max-xl:rounded-[30px] max-lg:rounded-[20px] max-md:rounded-none">
          {block.title || block.text ? (
            <div className="wrapper p-from-20 p-to-40">
              <div className="flex-center flex-col max-sm:items-start">
                {block.title ? (
                  <h2 className="split md:opacity-0 text-from-24 text-to-64 text-black font-secondary italic tracking-[-3px] max-xl:tracking-[-2px] max-lg:tracking-[-1px] max-md:tracking-[-0.5px]">
                    {block.title}
                  </h2>
                ) : null}
                {block.text ? <div className="split md:opacity-0 text-[16px] text-black/50 font-medium">{block.text}</div> : null}
              </div>
            </div>
          ) : null}
          <div {...REVEAL} className="wrapper flex-center max-sm:block max-sm:w-fit max-md:py-15">
            <div className="pastry-tabs bg-white rounded-full p-5 flex items-center gap-11 max-sm:w-auto max-sm:shrink-0 max-sm:overflow-x-auto" role="tablist">
              {tabs.map((tab, i) => (
                <button
                  key={tab.type}
                  type="button"
                  role="tab"
                  data-click-trigger={`pastry-${i}`}
                  data-click-group="pastry"
                  data-click-args="self target always-open group"
                  className={i === 0 ? `${TAB_CLASS} toggle` : TAB_CLASS}
                >
                  {tab.label}
                </button>
              ))}
              <button
                type="button"
                role="tab"
                data-click-trigger={`pastry-${corporateIndex}`}
                data-click-group="pastry"
                data-click-args="self target always-open group"
                className={tabs.length === 0 ? `${TAB_CLASS} toggle` : TAB_CLASS}
              >
                {t('KURUMSAL SİPARİŞ')}
              </button>
            </div>
          </div>
          <div {...REVEAL} className="relative">
            {tabs.map((tab, i) => (
              <div
                key={tab.type}
                data-click-target={`pastry-${i}`}
                data-click-group="pastry"
                className={i === 0 ? 'grid grid-rows-[0fr] toggle:grid-rows-[1fr] duration-500 toggle' : 'grid grid-rows-[0fr] toggle:grid-rows-[1fr] duration-500'}
              >
                <div className="overflow-hidden">
                  <div className="wrapper py-from-20 py-to-80 grid grid-cols-3 gap-from-14 gap-to-28 max-md:grid-cols-2 max-sm:grid-cols-1">
                    {tab.products.map((product) => (
                      <ProductCard key={`product-${tab.type}-${product.id}`} product={product} locale={locale} labels={labels} fallbackMedia={fallbackMedia} />
                    ))}
                  </div>
                </div>
              </div>
            ))}

            <div
              data-click-target={`pastry-${corporateIndex}`}
              data-click-group="pastry"
              className={
                tabs.length === 0 ? 'grid grid-rows-[0fr] toggle:grid-rows-[1fr] duration-500 toggle' : 'grid grid-rows-[0fr] toggle:grid-rows-[1fr] duration-500'
              }
            >
              <div className="overflow-hidden">
                <div className="max-w-1200 mx-auto container py-30 max-md:px-0">
                  <FormHeading title={block.corporate_title} text={block.corporate_text} />
                  {block.corporate_form_id ? <SiteForm form={block.corporate_form_id} locale={locale} variant="light" /> : null}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <script type="module" dangerouslySetInnerHTML={{ __html: TAB_SCRIPT }} />
    </>
  )
}
