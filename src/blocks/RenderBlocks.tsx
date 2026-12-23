import React from 'react'
import type { Block } from '@/types'
import { Album } from './Album'
import { Catalog } from './Catalog'
import { Columns } from './Columns'
import { Facts } from './Facts'
import { Jump } from './Jump'
import { Placeholder } from './Placeholder'
import { Prose } from './Prose'
import { Quote } from './Quote'
import { Table } from './Table'
import { Works } from './Works'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  album: Album,
  catalog: Catalog,
  columns: Columns,
  facts: Facts,
  jump: Jump,
  placeholder: Placeholder,
  prose: Prose,
  quote: Quote,
  table: Table,
  works: Works,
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
