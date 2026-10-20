import type { Block } from 'payload'

import { AboutUsFeatures } from './about-us/Features'
import { AboutUsHistory } from './about-us/History'
import { AboutUsStory } from './about-us/Story'
import { AboutUsVideo } from './about-us/Video'
import { AboutUsVision } from './about-us/Vision'
import { CareerPositions } from './career/Positions'
import { ContactMain } from './contact/Main'
import { FranchisingApplicationForm } from './franchising/ApplicationForm'
import { FranchisingConceptSlider } from './franchising/ConceptSlider'
import { FranchisingIntro } from './franchising/Intro'
import { FranchisingProcess } from './franchising/Process'
import { GeneralCertificateList } from './general/CertificateList'
import { GeneralFaq } from './general/Faq'
import { GeneralImage } from './general/Image'
import { GeneralNews } from './general/News'
import { GeneralPageHero } from './general/PageHero'
import { GeneralPostList } from './general/PostList'
import { GeneralRichText } from './general/RichText'
import { HomeBestSellers } from './home/BestSellers'
import { HomeDealers } from './home/Dealers'
import { HomeFranchising } from './home/Franchising'
import { HomeHeroSlider } from './home/HeroSlider'
import { HomeStory } from './home/Story'
import { HomeVisit } from './home/Visit'
import { NutritionalValuesNutritionTable } from './nutritional-values/NutritionTable'
import { PastryBreakGallery } from './pastry-break/Gallery'
import { PastryBreakHero } from './pastry-break/Hero'
import { PastryBreakSocial } from './pastry-break/Social'
import { PastryBreakStory } from './pastry-break/Story'
import { PastryBreakVideo } from './pastry-break/Video'
import { PastryOrderProducts } from './pastry-order/Products'
import { PastryOrderSteps } from './pastry-order/Steps'
import { ProductionFacilitiesFacilities } from './production-facilities/Facilities'
import { VideosVideoList } from './videos/VideoList'
import { VideosYoutubeChannel } from './videos/YoutubeChannel'

export {
  AboutUsFeatures,
  AboutUsHistory,
  AboutUsStory,
  AboutUsVideo,
  AboutUsVision,
  CareerPositions,
  ContactMain,
  FranchisingApplicationForm,
  FranchisingConceptSlider,
  FranchisingIntro,
  FranchisingProcess,
  GeneralCertificateList,
  GeneralFaq,
  GeneralImage,
  GeneralNews,
  GeneralPageHero,
  GeneralPostList,
  GeneralRichText,
  HomeBestSellers,
  HomeDealers,
  HomeFranchising,
  HomeHeroSlider,
  HomeStory,
  HomeVisit,
  NutritionalValuesNutritionTable,
  PastryBreakGallery,
  PastryBreakHero,
  PastryBreakSocial,
  PastryBreakStory,
  PastryBreakVideo,
  PastryOrderProducts,
  PastryOrderSteps,
  ProductionFacilitiesFacilities,
  VideosVideoList,
  VideosYoutubeChannel,
}

/** Filament `$name` → Payload block slug (`blockType`). */
export const filamentBlockMap: Record<string, string> = {
  'about-us.features': AboutUsFeatures.slug,
  'about-us.history': AboutUsHistory.slug,
  'about-us.story': AboutUsStory.slug,
  'about-us.video': AboutUsVideo.slug,
  'about-us.vision': AboutUsVision.slug,
  'career.positions': CareerPositions.slug,
  'contact.main': ContactMain.slug,
  'franchising.application-form': FranchisingApplicationForm.slug,
  'franchising.concept-slider': FranchisingConceptSlider.slug,
  'franchising.intro': FranchisingIntro.slug,
  'franchising.process': FranchisingProcess.slug,
  'general.certificate-list': GeneralCertificateList.slug,
  'general.faq': GeneralFaq.slug,
  'general.image': GeneralImage.slug,
  'general.news': GeneralNews.slug,
  'general.page-hero': GeneralPageHero.slug,
  'general.post-list': GeneralPostList.slug,
  'general.rich-text': GeneralRichText.slug,
  'home.best-sellers': HomeBestSellers.slug,
  'home.dealers': HomeDealers.slug,
  'home.franchising': HomeFranchising.slug,
  'home.hero-slider': HomeHeroSlider.slug,
  'home.story': HomeStory.slug,
  'home.visit': HomeVisit.slug,
  'nutritional-values.nutrition-table': NutritionalValuesNutritionTable.slug,
  'pastry-break.gallery': PastryBreakGallery.slug,
  'pastry-break.hero': PastryBreakHero.slug,
  'pastry-break.social': PastryBreakSocial.slug,
  'pastry-break.story': PastryBreakStory.slug,
  'pastry-break.video': PastryBreakVideo.slug,
  'pastry-order.products': PastryOrderProducts.slug,
  'pastry-order.steps': PastryOrderSteps.slug,
  'production-facilities.facilities': ProductionFacilitiesFacilities.slug,
  'videos.video-list': VideosVideoList.slug,
  'videos.youtube-channel': VideosYoutubeChannel.slug,
}

/** Every page block, in the order the "Sayfa Blokları" picker lists them. */
export const pageBlocks: Block[] = [
  GeneralPageHero,
  GeneralRichText,
  GeneralImage,
  GeneralFaq,
  GeneralNews,
  GeneralPostList,
  GeneralCertificateList,
  HomeHeroSlider,
  HomeBestSellers,
  HomeFranchising,
  HomeStory,
  HomeVisit,
  HomeDealers,
  AboutUsVideo,
  AboutUsStory,
  AboutUsFeatures,
  AboutUsVision,
  AboutUsHistory,
  FranchisingIntro,
  FranchisingProcess,
  FranchisingApplicationForm,
  FranchisingConceptSlider,
  CareerPositions,
  ContactMain,
  NutritionalValuesNutritionTable,
  PastryOrderSteps,
  PastryOrderProducts,
  PastryBreakHero,
  PastryBreakStory,
  PastryBreakGallery,
  PastryBreakVideo,
  PastryBreakSocial,
  ProductionFacilitiesFacilities,
  VideosYoutubeChannel,
  VideosVideoList,
]
