import type { BlockRegistry } from '../registry'
import { Main } from './Main'

// Each key is a blockType from src/blocks/contact.
export const blocks: BlockRegistry = {
  contactMain: Main,
}
