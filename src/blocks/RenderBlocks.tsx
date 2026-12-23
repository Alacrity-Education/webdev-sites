import React from 'react'
import type { Block } from '@/types'
import { Call } from './Call'
import { Cards } from './Cards'
import { Documents } from './Documents'
import { Facts } from './Facts'
import { Placeholder } from './Placeholder'
import { Product } from './Product'
import { Prose } from './Prose'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  call: Call,
  cards: Cards,
  documents: Documents,
  facts: Facts,
  placeholder: Placeholder,
  product: Product,
  prose: Prose,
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
