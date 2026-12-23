import React from 'react'
import type { Block } from '@/types'
import { Album } from './Album'
import { Catalog } from './Catalog'
import { Documents } from './Documents'
import { Drawings } from './Drawings'
import { Facts } from './Facts'
import { PanelTypes } from './PanelTypes'
import { Placeholder } from './Placeholder'
import { Prose } from './Prose'
import { Suppliers } from './Suppliers'
import { Table } from './Table'
import { Zinc } from './Zinc'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  album: Album,
  catalog: Catalog,
  documents: Documents,
  drawings: Drawings,
  facts: Facts,
  panelTypes: PanelTypes,
  placeholder: Placeholder,
  prose: Prose,
  suppliers: Suppliers,
  table: Table,
  zinc: Zinc,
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
