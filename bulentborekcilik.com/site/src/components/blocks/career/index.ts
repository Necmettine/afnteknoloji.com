import type { BlockRegistry } from '../registry'
import { Positions } from './Positions'

// Each key is a blockType from src/blocks/career.
export const blocks: BlockRegistry = {
  careerPositions: Positions,
}
