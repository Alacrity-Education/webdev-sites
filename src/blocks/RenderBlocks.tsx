import React from 'react'
import type { Block } from '@/types'
import { Order } from './Order'
import { Kinds, Products, Uses } from './Products'
import { Ask, Contact, Placeholder, Split } from './Simple'

type AnyBlock = (props: never) => React.ReactNode | Promise<React.ReactNode>

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS: Record<string, AnyBlock> = {
  ask: Ask,
  contact: Contact,
  kinds: Kinds,
  order: Order,
  placeholder: Placeholder as AnyBlock,
  products: Products,
  split: Split as AnyBlock,
  uses: Uses,
}

export const RenderBlocks: React.FC<{ blocks: Block[] }> = ({ blocks }) => (
  <>
    {blocks.map(({ blockType, ...props }, i) => {
      const Component = BLOCKS[blockType] as React.ComponentType<Record<string, unknown>> | undefined
      if (!Component) throw new Error(`content/pages: unknown blockType "${blockType}"`)
      return <Component key={i} {...props} />
    })}
  </>
)
