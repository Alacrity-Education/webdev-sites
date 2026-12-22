import React from 'react'
import type { Block } from '@/types'
import { Album } from './Album'
import { Cards } from './Cards'
import { Depots } from './Depots'
import { Facts } from './Facts'
import { Lines } from './Lines'
import { Offer } from './Offer'
import { Others } from './Others'
import { Placeholder } from './Placeholder'
import { Prose } from './Prose'
import { Range } from './Range'
import { Split } from './Split'
import { Table } from './Table'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  album: Album,
  cards: Cards,
  depots: Depots,
  facts: Facts,
  lines: Lines,
  offer: Offer,
  others: Others,
  placeholder: Placeholder,
  prose: Prose,
  range: Range,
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
