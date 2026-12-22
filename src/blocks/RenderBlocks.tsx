import React from 'react'
import type { Block } from '@/types'
import { Ask } from './Ask'
import { Catalog } from './Catalog'
import { Contact } from './Contact'
import { Gallery } from './Gallery'
import { Rooms } from './Rooms'
import { Shops } from './Shops'
import { Facts, List, Placeholder, Related, Split } from './Simple'

type AnyBlock = (props: never) => React.ReactNode | Promise<React.ReactNode>

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS: Record<string, AnyBlock> = {
  ask: Ask,
  catalog: Catalog,
  contact: Contact,
  facts: Facts as AnyBlock,
  gallery: Gallery,
  list: List as AnyBlock,
  placeholder: Placeholder as AnyBlock,
  related: Related as AnyBlock,
  rooms: Rooms as AnyBlock,
  shops: Shops,
  split: Split as AnyBlock,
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
