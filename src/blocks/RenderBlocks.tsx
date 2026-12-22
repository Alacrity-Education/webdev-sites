import React from 'react'
import type { Block } from '@/types'
import { Album } from './Album'
import { Ask } from './Ask'
import { Cards } from './Cards'
import { Facts } from './Facts'
import { Placeholder } from './Placeholder'
import { Places } from './Places'
import { Prose } from './Prose'
import { Shapes } from './Shapes'
import { Split } from './Split'
import { Table } from './Table'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  album: Album,
  ask: Ask,
  cards: Cards,
  facts: Facts,
  placeholder: Placeholder,
  places: Places,
  prose: Prose,
  shapes: Shapes,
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
