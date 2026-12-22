import React from 'react'
import type { Block } from '@/types'
import { Ask } from './Ask'
import { Contact } from './Contact'
import { Gallery } from './Gallery'
import { Products } from './Products'
import { Services } from './Services'
import { Columns, Facts, Placeholder, Split, Table } from './Simple'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS: Record<string, unknown> = {
  ask: Ask,
  columns: Columns,
  contact: Contact,
  facts: Facts,
  gallery: Gallery,
  placeholder: Placeholder,
  products: Products,
  services: Services,
  split: Split,
  table: Table,
}

export const RenderBlocks: React.FC<{ blocks: Block[] }> = ({ blocks }) => (
  <>
    {blocks.map(({ blockType, ...props }, i) => {
      const Component = BLOCKS[blockType] as
        | React.ComponentType<Record<string, unknown>>
        | undefined
      if (!Component) throw new Error(`content/pages: unknown blockType "${blockType}"`)
      return <Component key={i} {...props} />
    })}
  </>
)
