import React from 'react'
import type { Block } from '@/types'
import { Call } from './Call'
import { Cards } from './Cards'
import { Facts } from './Facts'
import { Gallery } from './Gallery'
import { Placeholder } from './Placeholder'
import { Points } from './Points'
import { Prose } from './Prose'
import { Work } from './Work'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  call: Call,
  cards: Cards,
  facts: Facts,
  gallery: Gallery,
  placeholder: Placeholder,
  points: Points,
  prose: Prose,
  work: Work,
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
