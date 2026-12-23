import React from 'react'
import type { Block } from '@/types'
import { EuNotices } from './EuNotices'
import { Facts } from './Facts'
import { Machines } from './Machines'
import { Notice } from './Notice'
import { Order } from './Order'
import { Placeholder } from './Placeholder'
import { Prose } from './Prose'
import { Trades } from './Trades'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  facts: Facts,
  machines: Machines,
  notice: Notice,
  notices: EuNotices,
  order: Order,
  placeholder: Placeholder,
  prose: Prose,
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
