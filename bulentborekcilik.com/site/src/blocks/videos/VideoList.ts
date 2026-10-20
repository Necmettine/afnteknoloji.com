import type { Block } from 'payload'

import { mediaField } from '../../fields/media'

/** App\Services\YoutubeThumbnail::id(): the 11-character video id of a YouTube link, or null. */
export const youtubeId = (url: string | null | undefined): string | null =>
  url?.match(/(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/))([\w-]{11})/)?.[1] ??
  null

/** Rows saved before the type choice existed have no type: they are YouTube links. */
const isYoutube = (siblingData: unknown): boolean => (siblingData as { type?: unknown } | null)?.type !== 'video'

/**
 * videos.video-list — the videos grid, each card opening in a lightbox: a YouTube link (cover from
 * YouTube) or a video from the media library with an optional cover.
 */
export const VideosVideoList: Block = {
  slug: 'videosVideoList',
  interfaceName: 'VideosVideoListBlock',
  labels: { singular: 'Videolar - Video Listesi', plural: 'Videolar - Video Listesi' },
  fields: [
    {
      name: 'items',
      label: 'Videolar',
      type: 'array',
      fields: [
        {
          // Filament ToggleButtons (inline): stored as the same string values.
          name: 'type',
          label: 'Video Türü',
          type: 'radio',
          required: true,
          defaultValue: 'youtube',
          options: [
            { label: 'YouTube', value: 'youtube' },
            { label: 'Video Dosyası', value: 'video' },
          ],
          admin: { layout: 'horizontal' },
        },
        {
          name: 'url',
          label: 'YouTube Linki',
          type: 'text',
          admin: {
            description: "Kapak görseli YouTube'dan otomatik çekilir.",
            condition: (_data, siblingData) => isYoutube(siblingData),
          },
          validate: (value: unknown, { siblingData }: { siblingData: unknown }) => {
            if (!isYoutube(siblingData)) return true
            if (typeof value !== 'string' || value.trim() === '') return 'Bu alan zorunludur.'
            return youtubeId(value) ? true : 'Geçerli bir YouTube video linki girin.'
          },
        },
        {
          type: 'row',
          admin: { condition: (_data, siblingData) => !isYoutube(siblingData) },
          fields: [
            {
              ...mediaField({ name: 'video', label: 'Video', accept: ['video'] }),
              validate: (value: unknown, { siblingData }: { siblingData: unknown }) =>
                isYoutube(siblingData) || (value !== null && value !== undefined && value !== '') ? true : 'Bu alan zorunludur.',
            },
            mediaField({
              name: 'cover',
              label: 'Kapak Görseli',
              accept: ['image'],
              description: 'Boş bırakılırsa videonun ilk karesi gösterilir.',
            }),
          ],
        },
        {
          type: 'row',
          fields: [
            { name: 'title', label: 'Başlık', type: 'text' },
            { name: 'views', label: 'Görüntülenme', type: 'text', admin: { placeholder: '279,377 Görüntüleme' } },
          ],
        },
      ],
    },
  ],
}
