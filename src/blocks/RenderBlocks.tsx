import React from 'react'
import type { Block } from '@/types'
import { Call } from './Call'
import { Facts } from './Facts'
import { Figure } from './Figure'
import { Jump } from './Jump'
import { Lines } from './Lines'
import { Links } from './Links'
import { Photos } from './Photos'
import { Placeholder } from './Placeholder'
import { Products } from './Products'
import { Prose } from './Prose'
import { Timeline } from './Timeline'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  call: Call,
  facts: Facts,
  figure: Figure,
  jump: Jump,
  lines: Lines,
  links: Links,
  photos: Photos,
  placeholder: Placeholder,
  products: Products,
  prose: Prose,
  timeline: Timeline,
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
