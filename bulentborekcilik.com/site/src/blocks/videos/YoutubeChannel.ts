import type { Block } from 'payload'

import { buttonField } from '../../fields/button'
import { mediaField } from '../../fields/media'

/** videos.youtube-channel — logo, channel name, stats, a short description and the subscribe button. */
export const VideosYoutubeChannel: Block = {
  slug: 'videosYoutubeChannel',
  interfaceName: 'VideosYoutubeChannelBlock',
  labels: { singular: 'Videolar - YouTube Kanalı', plural: 'Videolar - YouTube Kanalı' },
  fields: [
    mediaField({ name: 'logo', label: 'Logo', accept: ['image'] }),
    {
      type: 'row',
      fields: [
        { name: 'label', label: 'Üst Başlık', type: 'text' },
        { name: 'channel', label: 'Kanal Adı', type: 'text' },
      ],
    },
    {
      name: 'stats',
      label: 'İstatistikler',
      type: 'array',
      admin: { initCollapsed: true },
      fields: [{ name: 'text', label: 'Metin', type: 'text', required: true }],
    },
    { name: 'description', label: 'Açıklama', type: 'textarea' },
    buttonField(),
  ],
}
