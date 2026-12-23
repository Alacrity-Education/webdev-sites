import React from 'react'
import type { Block } from '@/types'
import { Buildings } from './Buildings'
import { Facts } from './Facts'
import { Notices } from './Notices'
import { Panels } from './Panels'
import { Placeholder } from './Placeholder'
import { Prose } from './Prose'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  buildings: Buildings,
  facts: Facts,
  notices: Notices,
  panels: Panels,
  placeholder: Placeholder,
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
