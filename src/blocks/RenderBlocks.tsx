import React from 'react'
import type { Block } from '@/types'
import { Ask, Contact } from './Contact'
import { Cards, Columns, Facts, Gallery, Machine, Related, Split } from './Simple'

type AnyBlock = (props: never) => React.ReactNode | Promise<React.ReactNode>

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS: Record<string, AnyBlock> = {
  ask: Ask,
  cards: Cards as AnyBlock,
  columns: Columns as AnyBlock,
  contact: Contact,
  facts: Facts as AnyBlock,
  gallery: Gallery as AnyBlock,
  machine: Machine as AnyBlock,
  related: Related as AnyBlock,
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
