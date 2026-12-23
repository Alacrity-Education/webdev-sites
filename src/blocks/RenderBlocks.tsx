import React from 'react'
import type { Block } from '@/types'
import { Delivery } from './Delivery'
import { Facts } from './Facts'
import { Groups } from './Groups'
import { Placeholder } from './Placeholder'
import { Range } from './Range'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  delivery: Delivery,
  facts: Facts,
  groups: Groups,
  placeholder: Placeholder,
  range: Range,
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
