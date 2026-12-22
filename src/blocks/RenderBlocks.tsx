import React from 'react'
import type { Block } from '@/types'
import { Cards } from './Cards'
import { Entries } from './Entries'
import { Facts } from './Facts'
import { Gallery } from './Gallery'
import { Numbered } from './Numbered'
import { Placeholder } from './Placeholder'
import { Prose } from './Prose'
import { Split } from './Split'
import { Subnav } from './Subnav'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS: Record<string, React.ComponentType<never>> = {
  cards: Cards,
  entries: Entries,
  facts: Facts,
  gallery: Gallery,
  numbered: Numbered,
  placeholder: Placeholder,
  prose: Prose,
  split: Split,
  subnav: Subnav,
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
