import React from 'react'
import type { Block } from '@/types'
import { Facts } from './Facts'
import { Offer } from './Offer'
import { Photos } from './Photos'
import { Placeholder } from './Placeholder'
import { Prose } from './Prose'
import { Quantities } from './Quantities'
import { Source } from './Source'
import { Split } from './Split'
import { Types } from './Types'
import { Works } from './Works'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  facts: Facts,
  offer: Offer,
  photos: Photos,
  placeholder: Placeholder,
  prose: Prose,
  quantities: Quantities,
  source: Source,
  split: Split,
  types: Types,
  works: Works,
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
