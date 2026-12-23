import React from 'react'
import type { Block } from '@/types'
import { Brands } from './Brands'
import { Call } from './Call'
import { Facts } from './Facts'
import { Gallery } from './Gallery'
import { Jump } from './Jump'
import { Kinds } from './Kinds'
import { Placeholder } from './Placeholder'
import { Points } from './Points'
import { Prose } from './Prose'
import { Steps } from './Steps'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  brands: Brands,
  call: Call,
  facts: Facts,
  gallery: Gallery,
  jump: Jump,
  kinds: Kinds,
  placeholder: Placeholder,
  points: Points,
  prose: Prose,
  steps: Steps,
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
