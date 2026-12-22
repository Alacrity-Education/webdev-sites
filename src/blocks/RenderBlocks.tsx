import React from 'react'
import type { Block } from '@/types'
import { Events } from './Events'
import { Facts } from './Facts'
import { Lines } from './Lines'
import { People } from './People'
import { Placeholder } from './Placeholder'
import { Profile } from './Profile'
import { Prose } from './Prose'
import { Quote } from './Quote'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS: Record<string, React.ComponentType<never>> = {
  events: Events,
  facts: Facts,
  lines: Lines,
  people: People,
  placeholder: Placeholder,
  profile: Profile,
  prose: Prose,
  quote: Quote,
}

export const RenderBlocks: React.FC<{ blocks: Block[] }> = ({ blocks }) => (
  <>
    {blocks.map(({ blockType, ...props }, i) => {
      const Component = BLOCKS[blockType] as React.ComponentType<Record<string, unknown>> | undefined
      if (!Component) throw new Error(`content/pages: unknown blockType "${blockType}"`)
      return <Component key={i} {...props} />
    })}
  </>
)
