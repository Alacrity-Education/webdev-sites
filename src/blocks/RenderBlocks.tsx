import React from 'react'
import type { Block } from '@/types'
import { Facts } from './Facts'
import { Jet } from './Jet'
import { Photos } from './Photos'
import { Offer } from './Offer'
import { Placeholder } from './Placeholder'
import { Products } from './Products'
import { Prose } from './Prose'
import { Siblings } from './Siblings'
import { Split } from './Split'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  facts: Facts,
  jet: Jet,
  offer: Offer,
  photos: Photos,
  placeholder: Placeholder,
  products: Products,
  prose: Prose,
  siblings: Siblings,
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
