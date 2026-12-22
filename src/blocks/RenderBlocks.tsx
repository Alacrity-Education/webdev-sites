import React from 'react'
import type { Block } from '@/types'
import { ContactPage, ContactStrip } from './Contact'
import { DealerFinder, DealerList } from './Dealers'
import { Facts } from './Facts'
import { Figures } from './Figures'
import { InteriorParts } from './InteriorParts'
import { Placeholder } from './Placeholder'
import { Prose } from './Prose'
import { RangeList, RangeTiles } from './Ranges'
import { Renderings } from './Renderings'
import { Source } from './Source'
import { MetalParts } from './MetalParts'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  contactPage: ContactPage,
  contactStrip: ContactStrip,
  dealerFinder: DealerFinder,
  dealerList: DealerList,
  facts: Facts,
  figures: Figures,
  interiorParts: InteriorParts,
  metalParts: MetalParts,
  placeholder: Placeholder,
  prose: Prose,
  rangeList: RangeList,
  rangeTiles: RangeTiles,
  renderings: Renderings,
  source: Source,
} as unknown as Record<string, React.ComponentType<Record<string, unknown>>>

export const RenderBlocks: React.FC<{ blocks: Block[] }> = ({ blocks }) => (
  <>
    {blocks.map(({ blockType, ...props }, i) => {
      const Component = BLOCKS[blockType]
      if (!Component) throw new Error(`content/pages: unknown blockType "${blockType}"`)
      return <Component key={i} {...props} />
    })}
  </>
)
