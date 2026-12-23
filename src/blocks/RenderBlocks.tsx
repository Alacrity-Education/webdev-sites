import React from 'react'
import type { Block } from '@/types'
import { Compare } from './Compare'
import { Contact } from './Contact'
import { Names } from './Names'
import { Needs } from './Needs'
import { Placeholder } from './Placeholder'
import { Prose } from './Prose'
import { Waste } from './Waste'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  compare: Compare,
  contact: Contact,
  names: Names,
  needs: Needs,
  placeholder: Placeholder,
  prose: Prose,
  waste: Waste,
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
