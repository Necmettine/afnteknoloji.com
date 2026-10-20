import type { Block } from 'payload'

/**
 * general.post-list — the news & blog listing. It has no settings: posts and their categories are
 * managed under İçerik > Haber & Blog and listed at render time.
 */
export const GeneralPostList: Block = {
  slug: 'generalPostList',
  interfaceName: 'GeneralPostListBlock',
  labels: { singular: 'Genel - Haber & Blog Listesi', plural: 'Genel - Haber & Blog Listesi' },
  fields: [],
}
