import type { BlockRegistry } from '../registry'

import { Gallery } from './Gallery'
import { Hero } from './Hero'
import { Social } from './Social'
import { Story } from './Story'
import { Video } from './Video'

export const blocks: BlockRegistry = {
  pastryBreakHero: Hero,
  pastryBreakStory: Story,
  pastryBreakGallery: Gallery,
  pastryBreakVideo: Video,
  pastryBreakSocial: Social,
}
