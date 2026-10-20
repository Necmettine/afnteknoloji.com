import type { BlockRegistry } from '../registry'
import { ApplicationForm } from './ApplicationForm'
import { ConceptSlider } from './ConceptSlider'
import { Intro } from './Intro'
import { Process } from './Process'

// Each key is a blockType from src/blocks/franchising.
export const blocks: BlockRegistry = {
  franchisingIntro: Intro,
  franchisingProcess: Process,
  franchisingConceptSlider: ConceptSlider,
  franchisingApplicationForm: ApplicationForm,
}
