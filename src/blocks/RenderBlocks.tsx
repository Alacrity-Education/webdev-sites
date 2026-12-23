import React from 'react'
import type { Block } from '@/types'
import { Album } from './Album'
import { Cards } from './Cards'
import { Facts } from './Facts'
import { Grains } from './Grains'
import { Lanes } from './Lanes'
import { Offer } from './Offer'
import { Pair } from './Pair'
import { Placeholder } from './Placeholder'
import { Prose } from './Prose'
import { Split } from './Split'
import { Table } from './Table'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  album: Album,
  cards: Cards,
  facts: Facts,
  grains: Grains,
  lanes: Lanes,
  offer: Offer,
  pair: Pair,
  placeholder: Placeholder,
  prose: Prose,
  split: Split,
  table: Table,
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
