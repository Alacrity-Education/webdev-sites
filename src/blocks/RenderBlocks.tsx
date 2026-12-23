import React from 'react'
import type { Block } from '@/types'
import { Call } from './Call'
import { Compare } from './Compare'
import { Cranes } from './Cranes'
import { Facts } from './Facts'
import { Photos } from './Photos'
import { Placeholder } from './Placeholder'
import { Prose } from './Prose'
import { Source } from './Source'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  call: Call,
  compare: Compare,
  cranes: Cranes,
  facts: Facts,
  photos: Photos,
  placeholder: Placeholder,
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
