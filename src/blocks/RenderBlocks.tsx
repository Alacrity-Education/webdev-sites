import React from 'react'
import type { Block } from '@/types'
import { ContactBlock } from './ContactBlock'
import { Gallery } from './Gallery'
import { Lines } from './Lines'
import { List } from './List'
import { Map } from './Map'
import { Offer } from './Offer'
import { Order } from './Order'
import { Placeholder } from './Placeholder'
import { Specs } from './Specs'
import { Split } from './Split'
import { Years } from './Years'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  contact: ContactBlock,
  gallery: Gallery,
  lines: Lines,
  list: List,
  map: Map,
  offer: Offer,
  order: Order,
  placeholder: Placeholder,
  specs: Specs,
  split: Split,
  years: Years,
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
