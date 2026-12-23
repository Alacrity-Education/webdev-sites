import React from 'react'
import type { Block } from '@/types'
import { Address } from './Address'
import { Brands } from './Brands'
import { Fitting } from './Fitting'
import { Order } from './Order'
import { Prose } from './Prose'
import { Range } from './Range'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  address: Address,
  brands: Brands,
  fitting: Fitting,
  order: Order,
  prose: Prose,
  range: Range,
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
