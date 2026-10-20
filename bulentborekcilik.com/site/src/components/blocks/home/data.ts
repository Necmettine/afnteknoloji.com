import { cache } from 'react'

import { isMediaDoc, mediaSrcset, mediaUrl, type MediaValue } from '@/components/ui/Media'
import type { Locale } from '@/lib/i18n'
import { payload } from '@/lib/payload'
import type { Dealer, Product, ProductVariant, Setting } from '@/payload-types'

/** defaultImageUrl(): Settings > Genel > Varsayılan Görsel, else the bundled picture. */
export const defaultImageUrl = (settings: Setting) => mediaUrl(settings.general?.defaultImage) || '/assets/image/default.webp'

/** A card's `{ image, srcset }` (the models' cardImage()): the media's own copies, or the default picture's. */
export function cardImage(media: MediaValue, settings: Setting): { image: string; srcset: string | null } {
  if (isMediaDoc(media) && media.url) return { image: media.url, srcset: mediaSrcset(media) }
  return { image: defaultImageUrl(settings), srcset: mediaSrcset(settings.general?.defaultImage) }
}

export type OrderableProduct = Product & { activeVariants: ProductVariant[] }

const relationId = (value: number | { id: number } | null | undefined) =>
  value && typeof value === 'object' ? value.id : (value ?? null)

/**
 * Product::orderable() with its active variants: active products with at least one active
 * variant, in panel order; the variants in panel order too. Callers narrow the list themselves.
 */
export const getOrderableProducts = cache(
  async (locale: Locale): Promise<OrderableProduct[]> => {
    const p = await payload()
    const variants = (
      await p.find({
        collection: 'product-variants',
        locale,
        where: { isActive: { equals: true } },
        sort: '_order',
        pagination: false,
        depth: 1,
      })
    ).docs as ProductVariant[]

    const byProduct = new Map<number, ProductVariant[]>()
    for (const variant of variants) {
      const id = relationId(variant.product as number | Product)
      if (id === null) continue
      byProduct.set(id, [...(byProduct.get(id) ?? []), variant])
    }
    if (!byProduct.size) return []

    const products = (
      await p.find({
        collection: 'products',
        locale,
        where: {
          and: [{ isActive: { equals: true } }, { id: { in: [...byProduct.keys()] } }],
        },
        sort: '_order',
        pagination: false,
        depth: 1,
      })
    ).docs as Product[]

    return products.map((product) => ({ ...product, activeVariants: byProduct.get(product.id) ?? [] }))
  },
)

/** Product::cardImage(): the first active variant's picture, else the product's, else the default. */
export function productCardImage(product: OrderableProduct, settings: Setting) {
  const variantImage = product.activeVariants[0]?.image
  return cardImage(isMediaDoc(variantImage) && variantImage.url ? variantImage : product.image, settings)
}

/** Active dealers in panel order (Dealer::active()->ordered()). */
export const getActiveDealers = cache(async (locale: Locale): Promise<Dealer[]> => {
  const p = await payload()
  return (
    await p.find({
      collection: 'dealers',
      locale,
      where: { isActive: { equals: true } },
      sort: '_order',
      pagination: false,
      depth: 1,
    })
  ).docs as Dealer[]
})
