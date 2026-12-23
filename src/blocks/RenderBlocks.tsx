import React from 'react'
import type { Block } from '@/types'
import { Ask } from './Ask'
import { Cards } from './Cards'
import { Columns } from './Columns'
import { Facts } from './Facts'
import { Galleries } from './Galleries'
import { Jump } from './Jump'
import { Placeholder } from './Placeholder'
import { Prose } from './Prose'
import { Visit } from './Visit'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  ask: Ask,
  cards: Cards,
  columns: Columns,
  facts: Facts,
  galleries: Galleries,
  jump: Jump,
  placeholder: Placeholder,
  prose: Prose,
  visit: Visit,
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
