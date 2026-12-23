import React from 'react'
import type { Block } from '@/types'
import { Branches } from './Branches'
import { Contact } from './Contact'
import { Domains } from './Domains'
import { Facts } from './Facts'
import { Placeholder } from './Placeholder'
import { Points } from './Points'
import { Prose } from './Prose'
import { Reasons } from './Reasons'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  branches: Branches,
  contact: Contact,
  domains: Domains,
  facts: Facts,
  placeholder: Placeholder,
  points: Points,
  prose: Prose,
  reasons: Reasons,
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
