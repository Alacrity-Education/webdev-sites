import React from 'react'
import type { Block } from '@/types'
import { Facts } from './Facts'
import { Groups } from './Groups'
import { Metal } from './Metal'
import { Offer } from './Offer'
import { Placeholder } from './Placeholder'
import { Products } from './Products'
import { Prose } from './Prose'
import { Source } from './Source'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  facts: Facts,
  groups: Groups,
  metal: Metal,
  offer: Offer,
  placeholder: Placeholder,
  products: Products,
  prose: Prose,
  source: Source,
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
