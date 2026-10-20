import type { Block } from 'payload'

import { mediaField } from '../../fields/media'

/** pastry-break.gallery — endless photo carousel; each photo opens full screen. */
export const PastryBreakGallery: Block = {
  slug: 'pastryBreakGallery',
  interfaceName: 'PastryBreakGalleryBlock',
  labels: { singular: 'Bir Börek Molası - Galeri', plural: 'Bir Börek Molası - Galeri' },
  fields: [mediaField({ name: 'images', label: 'Görseller', accept: ['image'], hasMany: true })],
}
