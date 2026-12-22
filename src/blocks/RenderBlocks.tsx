import React from 'react'
import type { Block } from '@/types'
import { Boards } from './Boards'
import { Columns } from './Columns'
import { Facts } from './Facts'
import { Offer } from './Offer'
import { Placeholder } from './Placeholder'
import { Products } from './Products'
import { Prose } from './Prose'
import { Split } from './Split'
import { Steps } from './Steps'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  boards: Boards,
  columns: Columns,
  facts: Facts,
  offer: Offer,
  placeholder: Placeholder,
  products: Products,
  prose: Prose,
  split: Split,
  steps: Steps,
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
