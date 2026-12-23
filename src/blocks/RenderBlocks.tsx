import React from 'react'
import type { Block } from '@/types'
import { Activities } from './Activities'
import { Call } from './Call'
import { Facts } from './Facts'
import { Groups } from './Groups'
import { Names } from './Names'
import { Placeholder } from './Placeholder'
import { Prose } from './Prose'
import { Voltages } from './Voltages'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  activities: Activities,
  call: Call,
  facts: Facts,
  groups: Groups,
  names: Names,
  placeholder: Placeholder,
  prose: Prose,
  voltages: Voltages,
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
