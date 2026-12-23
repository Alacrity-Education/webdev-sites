import React from 'react'
import type { Block } from '@/types'
import { Directions } from './Directions'
import { Facts } from './Facts'
import { Leaflets } from './Leaflets'
import { Order } from './Order'
import { Placeholder } from './Placeholder'
import { Prose } from './Prose'
import { Shelf } from './Shelf'
import { Suppliers } from './Suppliers'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  directions: Directions,
  facts: Facts,
  leaflets: Leaflets,
  order: Order,
  placeholder: Placeholder,
  prose: Prose,
  shelf: Shelf,
  suppliers: Suppliers,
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
