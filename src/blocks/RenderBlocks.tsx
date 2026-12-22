import React from 'react'
import type { Block } from '@/types'
import { Cards } from './Cards'
import { Entries } from './Entries'
import { Facts } from './Facts'
import { Figures } from './Figures'
import { Gallery } from './Gallery'
import { Lists } from './Lists'
import { Placeholder } from './Placeholder'
import { Prose } from './Prose'
import { Split } from './Split'
import { Steps } from './Steps'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS: Record<string, React.ComponentType<never>> = {
  cards: Cards,
  entries: Entries,
  facts: Facts,
  figures: Figures,
  gallery: Gallery,
  lists: Lists,
  placeholder: Placeholder,
  prose: Prose,
  split: Split,
  steps: Steps,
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
