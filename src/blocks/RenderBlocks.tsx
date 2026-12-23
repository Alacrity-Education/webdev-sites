import React from 'react'
import type { Block } from '@/types'
import { Call } from './Call'
import { Facts } from './Facts'
import { Placeholder } from './Placeholder'
import { Projects } from './Projects'
import { Prose } from './Prose'
import { Services } from './Services'
import { Split } from './Split'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  call: Call,
  facts: Facts,
  placeholder: Placeholder,
  projects: Projects,
  prose: Prose,
  services: Services,
  split: Split,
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
