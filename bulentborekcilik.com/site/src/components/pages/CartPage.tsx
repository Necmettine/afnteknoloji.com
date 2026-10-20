import { honeypot } from '@/components/forms/guard'
import { fieldName } from '@/components/forms/validation'
import { Checkout } from '@/components/order/Checkout'
import { productCardLabels } from '@/components/order/labels'
import { checkoutPlaces } from '@/components/order/locations'
import { CartHero } from '@/components/order/CartHero'
import { ProductCard } from '@/components/order/ProductCard'
import { cartLines, orderableProducts, readCart } from '@/lib/cart'
import { localePath, translate, translator, type Locale } from '@/lib/i18n'
import { cartUrl, pageUrlByPlaceholder } from '@/lib/payload'
import type { Setting } from '@/payload-types'

/** data-animate + the non-standard `reveal` attribute the legacy animation script reads (spread: React prints unknown attributes as-is). */
const REVEAL = { 'data-animate': 'toggle once threshold:0.1', reveal: 'bottom' } as Record<string, string>


/**
 * Port of resources/views/cart/index.blade.php (CartController, pastry-order-detail.html): the
 * inner pages' hero, then the cart and order form (livewire.order.checkout), then the products
 * not in the cart yet ("Eklemek İster misiniz?").
 */
export async function CartPage({ locale, settings }: { locale: Locale; settings: Setting }) {
  const t = translator(locale)
  const items = await readCart()
  const [{ state }, products, franchisingUrl, orderPageUrl] = await Promise.all([
    cartLines(locale, items),
    orderableProducts(locale),
    pageUrlByPlaceholder('franchising', locale),
    pageUrlByPlaceholder('pastry-order', locale),
  ])
  // "Eklemek İster misiniz?": what is not in the cart yet (no variant of it is in the cart).
  const inCart = new Set(items.map(([id]) => id))
  const suggestions = products.filter((p) => !p.variants.some((v) => inCart.has(v.id)))
  const fallbackMedia = settings.general?.defaultImage
  const labels = productCardLabels(t)

  return (
    <>
      <CartHero
        title={t('Sepetim')}
        trail={[
          { title: t('Anasayfa'), url: localePath(locale, '') },
          { title: t('Sepetim'), url: cartUrl(locale) },
        ]}
        scrollLabel={t('Kaydır ve Keşfet')}
        breadcrumbLabel={t('Sayfa yolu')}
      />

      <section className="pastry-section relative py-from-20 py-to-60 bg-secondary">
        <div className="container max-sm:px-20">
          {/* data-animate stays outside the client component, whose re-renders would drop the class. */}
          <div {...REVEAL}>
            <Checkout
              locale={locale}
              title={t('Siparişi Tamamlayın')}
              text={t('Bilgilerinizi doldurun, size en yakın bayimizi seçin; siparişiniz bayimiz tarafından teslim edilsin.')}
              initial={state}
              places={checkoutPlaces()}
              franchisingUrl={franchisingUrl}
              orderPageUrl={orderPageUrl}
              honeypot={honeypot()}
              fallbackMedia={fallbackMedia}
              strings={{
                fields: {
                  name: fieldName(locale, 'name'),
                  email: fieldName(locale, 'email'),
                  phone: fieldName(locale, 'phone'),
                  address: fieldName(locale, 'address'),
                  province: fieldName(locale, 'province'),
                  district: fieldName(locale, 'district'),
                  message: fieldName(locale, 'message'),
                },
                placeholders: {
                  name: t('Ad ve Soyad'),
                  email: t('E-mail'),
                  phone: t('Telefon numarası'),
                  address: t('Adres'),
                  province: t('İl Seçiniz'),
                  district: t('İlçe Seçiniz'),
                  districtFirst: t('Önce İl Seçiniz'),
                  message: t('Mesajınız'),
                },
                search: t('Ara'),
                noResults: t('Sonuç bulunamadı.'),
                chooseDealer: t('Siparişinizi teslim edecek bayiyi seçin'),
                noDealer: t('Seçtiğiniz ilçede henüz bayimiz bulunmuyor.'),
                franchising: t('FRANCHISING BAŞVURUSU YAP'),
                consent: translate(locale, "Evet, Bülent Börek'ten :link hakkında bilgi almak istiyorum. İstediğim zaman abonelikten çıkabilirim."),
                consentLink: t('kampanyalar, özel indirimler ve etkinlikler'),
                submit: t('FORMU GÖNDER'),
                lock: t('Formu doldurmak için sepetinize ürün ekleyiniz.'),
                emptyTitle: t('Sepetiniz boş'),
                emptyText: t('Sipariş vermek istediğiniz ürünleri sepetinize ekleyin.'),
                browse: t('ÜRÜNLERİ İNCELE'),
                cart: t('Sepetim'),
                items: translate(locale, ':count Ürün'),
                remove: t('Kaldır'),
                decrease: t('Azalt'),
                increase: t('Artır'),
                quantity: t('Adet'),
                deposit: t('DEPOZİTO'),
                subtotal: t('Ara Toplam'),
                depositTotal: t('Depozito'),
                total: t('TOPLAM'),
              }}
            />
          </div>
        </div>
      </section>

      {suggestions.length > 0 ? (
        <section className="relative py-from-30 py-to-80">
          <div className="container max-sm:px-20">
            <div className="wrapper flex-between gap-from-15 gap-to-30 max-md:flex-col max-md:flex-center">
              <article className="prose max-md:text-center [&_h1,h2,h3,h4,h5,h6]:font-secondary">
                <h2>{t('Eklemek İster misiniz?')}</h2>
                <p>{t('Sipariş edilen böreklerimizi kapınıza kadar getiriyor, sofranıza misafir oluyoruz.')}</p>
              </article>
              <div className="wrapper flex-center gap-from-15 gap-to-20">
                {(
                  [
                    ['prev', 'rotate-90'],
                    ['next', '-rotate-90'],
                  ] as const
                ).map(([direction, rotation]) => (
                  <div key={direction} className="logo-hover">
                    <div
                      className={`swiperPastryDetail-${direction} group/button size-from-45 size-to-60 relative flex cursor-pointer items-center justify-center gap-30 duration-500 max-lg:gap-20 max-md:gap-12 [&.disabled]:pointer-events-none [&.disabled]:opacity-30`}
                      role="button"
                      aria-label={direction === 'prev' ? t('Önceki') : t('Sonraki')}
                    >
                      <div className="flex-center! pointer-events-none static! translate-x-0 translate-y-0 cursor-pointer after:hidden">
                        <svg className="size-from-45 size-to-60 relative rounded-full border-2 border-solid border-primary/30 duration-500" width="62" height="62" viewBox="0 0 80 80" fill="none" aria-hidden="true">
                          <circle cx="40" cy="40" r="39.5"></circle>
                          <circle
                            style={{ strokeDasharray: 251.3, strokeDashoffset: 251.3, strokeWidth: '5px' }}
                            className="outer stroke-primary duration-500 md:group-hover/button:[stroke-dashoffset:0]!"
                            cx="40"
                            cy="40"
                            r="40"
                          ></circle>
                        </svg>
                        <i
                          className={`icon icon-chevron-down absolute top-1/2 left-1/2 flex -translate-x-1/2 -translate-y-1/2 ${rotation} items-center justify-center text-primary duration-500`}
                          aria-hidden="true"
                        ></i>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="wrapper pt-from-20 pt-to-60">
              <div className="swiperPastryDetail overflow-clip">
                <div className="swiper-wrapper">
                  {suggestions.map((product) => (
                    <div key={product.id} className="swiper-slide">
                      <ProductCard product={product} locale={locale} labels={labels} fallbackMedia={fallbackMedia} />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      ) : null}
    </>
  )
}
