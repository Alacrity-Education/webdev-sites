import React from 'react'
import type { Block } from '@/types'
import { Areas } from './Areas'
import { Entries } from './Entries'
import { Facts } from './Facts'
import { Jump } from './Jump'
import { Lists } from './Lists'
import { Offer } from './Offer'
import { Placeholder } from './Placeholder'
import { Prose } from './Prose'
import { Source } from './Source'
import { Stages } from './Stages'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  areas: Areas,
  entries: Entries,
  facts: Facts,
  jump: Jump,
  lists: Lists,
  offer: Offer,
  placeholder: Placeholder,
  prose: Prose,
  source: Source,
  stages: Stages,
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
