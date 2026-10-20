import type { BlockRegistry } from '../registry'

import { VideoList } from './VideoList'
import { YoutubeChannel } from './YoutubeChannel'

export const blocks: BlockRegistry = {
  videosVideoList: VideoList,
  videosYoutubeChannel: YoutubeChannel,
}
