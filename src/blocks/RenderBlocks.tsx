import React from 'react'
import type { Block } from '@/types'
import { Contact } from './Contact'
import { Doors } from './Doors'
import { Facts } from './Facts'
import { Placeholder } from './Placeholder'
import { Points } from './Points'
import { Prose } from './Prose'
import { Terms } from './Terms'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  contact: Contact,
  doors: Doors,
  facts: Facts,
  placeholder: Placeholder,
  points: Points,
  prose: Prose,
  terms: Terms,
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
