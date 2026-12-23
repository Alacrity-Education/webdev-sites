import React from 'react'
import type { Block } from '@/types'
import { Contact } from './Contact'
import { Placeholder } from './Placeholder'
import { Split } from './Split'
import { Timeline } from './Timeline'
import { Works } from './Works'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  contact: Contact,
  placeholder: Placeholder,
  split: Split,
  timeline: Timeline,
  works: Works,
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
