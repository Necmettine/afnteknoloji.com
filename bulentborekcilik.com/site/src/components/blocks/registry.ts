import type { ComponentType } from 'react'

import type { BlockContext } from './types'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type BlockRegistry = Partial<Record<string, ComponentType<{ block: any; ctx: BlockContext }>>>

import { blocks as aboutUs } from './about-us'
import { blocks as career } from './career'
import { blocks as contact } from './contact'
import { blocks as franchising } from './franchising'
import { blocks as general } from './general'
import { blocks as home } from './home'
import { blocks as nutritionalValues } from './nutritional-values'
import { blocks as pastryBreak } from './pastry-break'
import { blocks as pastryOrder } from './pastry-order'
import { blocks as productionFacilities } from './production-facilities'
import { blocks as videos } from './videos'

export const registry: BlockRegistry = {
  ...aboutUs,
  ...career,
  ...contact,
  ...franchising,
  ...general,
  ...home,
  ...nutritionalValues,
  ...pastryBreak,
  ...pastryOrder,
  ...productionFacilities,
  ...videos,
}
