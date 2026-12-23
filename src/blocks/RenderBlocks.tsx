import React from 'react'
import type { Block } from '@/types'
import { Call } from './Call'
import { Counties } from './Counties'
import { Facts } from './Facts'
import { GreenJob } from './GreenJob'
import { Placeholder } from './Placeholder'
import { Plates } from './Plates'
import { Points } from './Points'
import { Press } from './Press'
import { Prose } from './Prose'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  call: Call,
  counties: Counties,
  facts: Facts,
  greenJob: GreenJob,
  placeholder: Placeholder,
  plates: Plates,
  points: Points,
  press: Press,
  prose: Prose,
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
