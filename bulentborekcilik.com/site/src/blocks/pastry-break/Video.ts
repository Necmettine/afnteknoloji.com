import type { Block } from 'payload'

import { mediaField } from '../../fields/media'

/** pastry-break.video — a full-width muted video that shrinks on scroll, with a lightbox. */
export const PastryBreakVideo: Block = {
  slug: 'pastryBreakVideo',
  interfaceName: 'PastryBreakVideoBlock',
  labels: { singular: 'Bir Börek Molası - Video', plural: 'Bir Börek Molası - Video' },
  fields: [mediaField({ name: 'video', label: 'Video', accept: ['video'] })],
}
