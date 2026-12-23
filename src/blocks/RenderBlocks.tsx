import React from 'react'
import type { Block } from '@/types'
import { Ask } from './Ask'
import { Kinds } from './Kinds'
import { Placeholder } from './Placeholder'
import { Prose } from './Prose'
import { Rows } from './Rows'
import { Split } from './Split'
import { Team } from './Team'
import { Wall } from './Wall'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  ask: Ask,
  kinds: Kinds,
  placeholder: Placeholder,
  prose: Prose,
  rows: Rows,
  split: Split,
  team: Team,
  wall: Wall,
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
