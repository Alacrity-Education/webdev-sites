import React from 'react'
import type { Block, Lang } from '@/types'
import { Cards } from './Cards'
import { Categories } from './Categories'
import { Facts } from './Facts'
import { Gallery } from './Gallery'
import { Offer } from './Offer'
import { Pair } from './Pair'
import { Place } from './Place'
import { Prose } from './Prose'
import { Search } from './Search'
import { Split } from './Split'
import { Steps } from './Steps'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  cards: Cards,
  categories: Categories,
  facts: Facts,
  gallery: Gallery,
  offer: Offer,
  pair: Pair,
  place: Place,
  prose: Prose,
  search: Search,
  split: Split,
  steps: Steps,
} as unknown as Record<string, React.ComponentType<Record<string, unknown> & { lang: Lang }>>

export const RenderBlocks: React.FC<{ blocks: Block[]; lang: Lang }> = ({ blocks, lang }) => (
  <>
    {blocks.map(({ blockType, ...props }, i) => {
      const Component = BLOCKS[blockType]
      if (!Component) throw new Error(`content/pages: unknown blockType "${blockType}"`)
      return <Component key={i} {...props} lang={lang} />
    })}
  </>
)
