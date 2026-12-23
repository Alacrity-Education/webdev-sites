import React from 'react'
import type { Block } from '@/types'
import { Directions } from './Directions'
import { Facts } from './Facts'
import { Leaflets } from './Leaflets'
import { Placeholder } from './Placeholder'
import { Prose } from './Prose'
import { Suppliers } from './Suppliers'
import { Uses } from './Uses'
import { Visit } from './Visit'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  directions: Directions,
  facts: Facts,
  leaflets: Leaflets,
  placeholder: Placeholder,
  prose: Prose,
  suppliers: Suppliers,
  uses: Uses,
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
