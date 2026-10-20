import type { BlockRegistry } from '../registry'

import { Products } from './Products'
import { Steps } from './Steps'

export const blocks: BlockRegistry = {
  pastryOrderProducts: Products,
  pastryOrderSteps: Steps,
}
