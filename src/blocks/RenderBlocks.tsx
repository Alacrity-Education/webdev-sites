import React from 'react'
import type { Block } from '@/types'
import { Catalog } from './Catalog'
import { ContactDetails } from './ContactDetails'
import { Names } from './Names'
import { Offer } from './Offer'
import { Operations } from './Operations'
import { Photos } from './Photos'
import { Prose } from './Prose'
import { Range } from './Range'
import { Split } from './Split'
import { Thickness } from './Thickness'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  catalog: Catalog,
  contact: ContactDetails,
  names: Names,
  offer: Offer,
  operations: Operations,
  photos: Photos,
  prose: Prose,
  range: Range,
  split: Split,
  thickness: Thickness,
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
