import React from 'react'
import type { Block } from '@/types'
import { Contact } from './Contact'
import { Facts } from './Facts'
import { Models } from './Models'
import { Placeholder } from './Placeholder'
import { Prose } from './Prose'
import { Range } from './Range'
import { Request } from './Request'
import { Steps } from './Steps'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  ask: Contact,
  contact: Contact,
  facts: Facts,
  models: Models,
  placeholder: Placeholder,
  prose: Prose,
  range: Range,
  request: Request,
  steps: Steps,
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
