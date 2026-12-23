import React from 'react'
import type { Block } from '@/types'
import { Classes } from './Classes'
import { Facts } from './Facts'
import { Offer } from './Offer'
import { Photos } from './Photos'
import { Placeholder } from './Placeholder'
import { Prose } from './Prose'
import { Reach } from './Reach'
import { Services } from './Services'
import { Split } from './Split'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  classes: Classes,
  facts: Facts,
  offer: Offer,
  photos: Photos,
  placeholder: Placeholder,
  prose: Prose,
  reach: Reach,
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
