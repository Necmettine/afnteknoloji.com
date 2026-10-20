import type { BlockRegistry } from '../registry'
import { HomeBestSellers } from './BestSellers'
import { HomeDealers } from './Dealers'
import { HomeFranchising } from './Franchising'
import { HomeHeroSlider } from './HeroSlider'
import { HomeStory } from './Story'
import { HomeVisit } from './Visit'

export { BlocksBeforeMain } from './BeforeMain'
export { HOME_INTRO_HTML_CLASS, HomeHeroPreloader } from './HeroSlider'

export const blocks: BlockRegistry = {
  homeHeroSlider: HomeHeroSlider,
  homeBestSellers: HomeBestSellers,
  homeFranchising: HomeFranchising,
  homeStory: HomeStory,
  homeVisit: HomeVisit,
  homeDealers: HomeDealers,
}
