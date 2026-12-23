import React from 'react'
import type { Block } from '@/types'
import { Documents, Facts, Funding, Motto, Notice, Order, Places, Split, Steps, Uses } from './blocks'
import { Placeholder } from './Placeholder'
import { Prose } from './Prose'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  documents: Documents,
  facts: Facts,
  funding: Funding,
  motto: Motto,
  notice: Notice,
  order: Order,
  placeholder: Placeholder,
  places: Places,
  prose: Prose,
  split: Split,
  steps: Steps,
  uses: Uses,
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
