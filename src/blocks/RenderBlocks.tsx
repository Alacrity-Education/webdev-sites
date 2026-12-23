import React from 'react'
import type { Block } from '@/types'
import { Columns } from './Columns'
import { Facts } from './Facts'
import { Finder } from './Finder'
import { Label } from './Label'
import { Offer } from './Offer'
import { Pair } from './Pair'
import { Placeholder } from './Placeholder'
import { Products } from './Products'
import { Prose } from './Prose'
import { Related } from './Related'
import { Split } from './Split'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  columns: Columns,
  facts: Facts,
  finder: Finder,
  label: Label,
  offer: Offer,
  pair: Pair,
  placeholder: Placeholder,
  products: Products,
  prose: Prose,
  related: Related,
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
