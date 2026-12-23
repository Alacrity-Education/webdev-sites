import React from 'react'
import type { Block } from '@/types'
import { Catalog } from './Catalog'
import { Facts } from './Facts'
import { Notice } from './Notice'
import { Placeholder } from './Placeholder'
import { Products } from './Products'
import { Prose } from './Prose'
import { Split } from './Split'
import { Week } from './Week'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  catalog: Catalog,
  facts: Facts,
  notice: Notice,
  placeholder: Placeholder,
  products: Products,
  prose: Prose,
  split: Split,
  week: Week,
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
