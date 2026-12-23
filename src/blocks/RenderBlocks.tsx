import React from 'react'
import type { Block } from '@/types'
import { Call } from './Call'
import { Documents } from './Documents'
import { Facts } from './Facts'
import { Needs } from './Needs'
import { Placeholder } from './Placeholder'
import { Points } from './Points'
import { Prose } from './Prose'
import { Services } from './Services'
import { Years } from './Years'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  call: Call,
  documents: Documents,
  facts: Facts,
  needs: Needs,
  placeholder: Placeholder,
  points: Points,
  prose: Prose,
  services: Services,
  years: Years,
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
