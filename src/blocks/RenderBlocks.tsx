import React from 'react'
import type { Block } from '@/types'
import { Cards } from './Cards'
import { Columns } from './Columns'
import { Facts } from './Facts'
import { Gallery } from './Gallery'
import { Placeholder } from './Placeholder'
import { Prose } from './Prose'
import { Rows } from './Rows'
import { Split } from './Split'
import { Steps } from './Steps'
import { Table } from './Table'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  cards: Cards,
  columns: Columns,
  facts: Facts,
  gallery: Gallery,
  placeholder: Placeholder,
  prose: Prose,
  rows: Rows,
  split: Split,
  steps: Steps,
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
