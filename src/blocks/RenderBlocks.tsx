import React from 'react'
import type { Block } from '@/types'
import { Facts } from './Facts'
import { Order } from './Order'
import { Pair } from './Pair'
import { Palette } from './Palette'
import { Placeholder } from './Placeholder'
import { Product } from './Product'
import { Prose } from './Prose'
import { Steps } from './Steps'
import { Tiles } from './Tiles'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  facts: Facts,
  order: Order,
  pair: Pair,
  palette: Palette,
  placeholder: Placeholder,
  product: Product,
  prose: Prose,
  steps: Steps,
  tiles: Tiles,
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
