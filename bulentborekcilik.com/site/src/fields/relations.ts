import type { CollectionSlug } from 'payload'

/**
 * Collection slugs the page blocks point at.
 *
 * `payload-types.ts` is generated before these collections are registered, so their slugs are not
 * in `CollectionSlug` yet; the cast keeps the block configs type-checking until the types are
 * regenerated (`pnpm generate:types`), after which it is a no-op.
 */
const slug = (value: string): CollectionSlug => value as CollectionSlug

export const MEDIA = slug('media')
export const PRODUCTS = slug('products')
export const FORMS = slug('forms')
export const CATEGORIES = slug('categories')
