import React from 'react'
import type { Block } from '@/types'
import { Columns } from './Columns'
import { ContactBlock } from './ContactBlock'
import { Figures } from './Figures'
import { List } from './List'
import { Logos } from './Logos'
import { Offer } from './Offer'
import { Order } from './Order'
import { Placeholder } from './Placeholder'
import { Products } from './Products'
import { Prose } from './Prose'
import { Quote, Quotes } from './Quotes'
import { Specs } from './Specs'
import { Split } from './Split'
import { Visit } from './Visit'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  columns: Columns,
  contact: ContactBlock,
  figures: Figures,
  list: List,
  logos: Logos,
  offer: Offer,
  order: Order,
  placeholder: Placeholder,
  products: Products,
  prose: Prose,
  quote: Quote,
  quotes: Quotes,
  specs: Specs,
  split: Split,
  visit: Visit,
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
