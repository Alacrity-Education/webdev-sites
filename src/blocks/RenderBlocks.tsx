import React from 'react'
import type { Block } from '@/types'
import { Call } from './Call'
import { Documents } from './Documents'
import { Facts } from './Facts'
import { Lines } from './Lines'
import { Models } from './Models'
import { Photos } from './Photos'
import { Placeholder } from './Placeholder'
import { Pole } from './Pole'
import { Points } from './Points'
import { Prose } from './Prose'
import { Radius } from './Radius'
import { RadiusTables } from './RadiusTables'
import { Steps } from './Steps'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  call: Call,
  documents: Documents,
  facts: Facts,
  lines: Lines,
  models: Models,
  photos: Photos,
  placeholder: Placeholder,
  pole: Pole,
  points: Points,
  prose: Prose,
  radius: Radius,
  radiusTables: RadiusTables,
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
