import type { BlockRegistry } from '../registry'
import { AboutUsFeatures } from './Features'
import { AboutUsHistory } from './History'
import { AboutUsStory } from './Story'
import { AboutUsVideo } from './Video'
import { AboutUsVision } from './Vision'

export const blocks: BlockRegistry = {
  aboutUsFeatures: AboutUsFeatures,
  aboutUsHistory: AboutUsHistory,
  aboutUsStory: AboutUsStory,
  aboutUsVideo: AboutUsVideo,
  aboutUsVision: AboutUsVision,
}
