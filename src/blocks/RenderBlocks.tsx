import React from 'react'
import type { Block } from '@/types'
import { Catalog } from './Catalog'
import { Doors } from './Doors'
import { Facts } from './Facts'
import { Photos } from './Photos'
import { Placeholder } from './Placeholder'
import { Product, Products } from './Product'
import { Prose } from './Prose'
import { Split } from './Split'
import { Table } from './Table'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  catalog: Catalog,
  doors: Doors,
  facts: Facts,
  photos: Photos,
  placeholder: Placeholder,
  product: Product,
  products: Products,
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
