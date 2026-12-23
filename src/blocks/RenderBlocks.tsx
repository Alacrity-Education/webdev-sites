import React from 'react'
import type { Block } from '@/types'
import { Activities } from './Activities'
import { Facts } from './Facts'
import { Placeholder } from './Placeholder'
import { Visit } from './Visit'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = { activities: Activities, facts: Facts, placeholder: Placeholder, visit: Visit } as unknown as Record<
  string,
  React.ComponentType<Record<string, unknown>>
>

export const RenderBlocks: React.FC<{ blocks: Block[] }> = ({ blocks }) => (
  <>
    {blocks.map(({ blockType, ...props }, i) => {
      const Component = BLOCKS[blockType]
      if (!Component) throw new Error(`content/pages: unknown blockType "${blockType}"`)
      return <Component key={i} {...props} />
    })}
  </>
)
