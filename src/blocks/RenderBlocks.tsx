import React from 'react'
import type { Block } from '@/types'
import { Accounts } from './Accounts'
import { Cards } from './Cards'
import { Facts } from './Facts'
import { Gallery } from './Gallery'
import { List } from './List'
import { Placeholder } from './Placeholder'
import { Prose } from './Prose'
import { Quote } from './Quote'
import { Split } from './Split'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS: Record<string, React.ComponentType<never>> = {
  accounts: Accounts,
  cards: Cards,
  facts: Facts,
  gallery: Gallery,
  list: List,
  placeholder: Placeholder,
  prose: Prose,
  quote: Quote,
  split: Split,
}

export const RenderBlocks: React.FC<{ blocks: Block[] }> = ({ blocks }) => (
  <>
    {blocks.map(({ blockType, ...props }, i) => {
      const Component = BLOCKS[blockType] as React.ComponentType<Record<string, unknown>> | undefined
      if (!Component) throw new Error(`content/pages: unknown blockType "${blockType}"`)
      return <Component key={i} {...props} />
    })}
  </>
)
