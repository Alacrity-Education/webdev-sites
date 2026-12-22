import React from 'react'
import type { Block, Lang } from '@/types'
import { Ask } from './Ask'
import { Cards } from './Cards'
import { Contact } from './Contact'
import { Houses } from './Houses'
import { Models } from './Models'
import { Prices } from './Prices'
import { Facts, Gallery, List, Placeholder, Related, Split, Steps } from './Simple'
import { Walls } from './Walls'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  ask: Ask,
  cards: Cards,
  contact: Contact,
  facts: Facts,
  gallery: Gallery,
  houses: Houses,
  list: List,
  models: Models,
  placeholder: Placeholder,
  prices: Prices,
  related: Related,
  split: Split,
  steps: Steps,
  walls: Walls,
} as unknown as Record<string, React.ComponentType<Record<string, unknown>>>

export const RenderBlocks: React.FC<{ blocks: Block[]; lang: Lang }> = ({ blocks, lang }) => (
  <>
    {blocks.map(({ blockType, ...props }, i) => {
      const Component = BLOCKS[blockType]
      if (!Component) throw new Error(`content/pages: unknown blockType "${blockType}"`)
      return <Component key={i} lang={lang} {...props} />
    })}
  </>
)
