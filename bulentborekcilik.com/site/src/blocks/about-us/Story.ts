import type { Block } from 'payload'

import { mediaField } from '../../fields/media'

/** about-us.story — a sticky title beside a playable video and the story text. */
export const AboutUsStory: Block = {
  slug: 'aboutUsStory',
  interfaceName: 'AboutUsStoryBlock',
  labels: { singular: 'Hakkımızda - Hikaye', plural: 'Hakkımızda - Hikaye' },
  fields: [
    { name: 'title', label: 'Başlık', type: 'text' },
    mediaField({ name: 'video', label: 'Video', accept: ['video'], description: 'Oynat butonu videoyu büyük açar.' }),
    { name: 'content', label: 'Metin', type: 'richText' },
  ],
}
