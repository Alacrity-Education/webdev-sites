import React from 'react'
import type { Block } from '@/types'
import { Catalog } from './Catalog'
import { Facts } from './Facts'
import { Courses } from './Courses'
import { Names } from './Names'
import { Sites } from './Sites'
import { Photos } from './Photos'
import { Offer } from './Offer'
import { Placeholder } from './Placeholder'
import { Prose } from './Prose'
import { Split } from './Split'
import { Trades } from './Trades'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  catalog: Catalog,
  facts: Facts,
  courses: Courses,
  names: Names,
  sites: Sites,
  offer: Offer,
  photos: Photos,
  placeholder: Placeholder,
  prose: Prose,
  split: Split,
  trades: Trades,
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
