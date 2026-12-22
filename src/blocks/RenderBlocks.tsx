import React from 'react'
import type { Block } from '@/types'
import { Ask } from './Ask'
import { Catalog } from './Catalog'
import { Rooms } from './Rooms'
import { Showroom } from './Showroom'
import { Facts, Placeholder, Related, Split } from './Simple'
import { Steps } from './Steps'
import { Styles } from './Styles'

type AnyBlock = (props: never) => React.ReactNode | Promise<React.ReactNode>

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS: Record<string, AnyBlock> = {
  ask: Ask,
  catalog: Catalog,
  facts: Facts as AnyBlock,
  placeholder: Placeholder as AnyBlock,
  related: Related as AnyBlock,
  rooms: Rooms as AnyBlock,
  showroom: Showroom,
  split: Split as AnyBlock,
  steps: Steps as AnyBlock,
  styles: Styles as AnyBlock,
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
