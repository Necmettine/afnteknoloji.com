import type { Block } from 'payload'

import { mediaField } from '../../fields/media'

/** about-us.video — the wide video under the About Us hero, half on the dark band above. */
export const AboutUsVideo: Block = {
  slug: 'aboutUsVideo',
  interfaceName: 'AboutUsVideoBlock',
  labels: { singular: 'Hakkımızda - Video', plural: 'Hakkımızda - Video' },
  fields: [mediaField({ name: 'video', label: 'Video / Görsel', accept: ['video', 'image'] })],
}
