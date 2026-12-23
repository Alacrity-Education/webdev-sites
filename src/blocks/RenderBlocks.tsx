import React from 'react'
import type { Block } from '@/types'
import { Catalog } from './Catalog'
import { Columns } from './Columns'
import { ContactBlock } from './ContactBlock'
import { Formats } from './Formats'
import { Index } from './Index'
import { Map } from './Map'
import { Offer } from './Offer'
import { Order } from './Order'
import { Placeholder } from './Placeholder'
import { Services } from './Services'
import { Split } from './Split'
import { Text } from './Text'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  catalog: Catalog,
  columns: Columns,
  contact: ContactBlock,
  formats: Formats,
  index: Index,
  map: Map,
  offer: Offer,
  order: Order,
  placeholder: Placeholder,
  services: Services,
  split: Split,
  text: Text,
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
