import type { BlockRegistry } from '../registry'
import { CertificateList } from './CertificateList'
import { Faq } from './Faq'
import { ImageBlock } from './Image'
import { News } from './News'
import { PageHero } from './PageHero'
import { PostList } from './PostList'
import { RichTextBlock } from './RichText'

// Each key is a blockType from src/blocks/general.
export const blocks: BlockRegistry = {
  generalPageHero: PageHero,
  generalRichText: RichTextBlock,
  generalImage: ImageBlock,
  generalFaq: Faq,
  generalNews: News,
  generalPostList: PostList,
  generalCertificateList: CertificateList,
}
