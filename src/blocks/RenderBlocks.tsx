import React from 'react'
import type { Block } from '@/types'
import { Cards } from './Cards'
import { Compare } from './Compare'
import { Facts } from './Facts'
import { Machines } from './Machines'
import { Offer } from './Offer'
import { Order } from './Order'
import { Picker } from './Picker'
import { Placeholder } from './Placeholder'
import { Prose } from './Prose'
import { Split } from './Split'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  cards: Cards,
  compare: Compare,
  facts: Facts,
  machines: Machines,
  offer: Offer,
  order: Order,
  picker: Picker,
  placeholder: Placeholder,
  prose: Prose,
  split: Split,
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
