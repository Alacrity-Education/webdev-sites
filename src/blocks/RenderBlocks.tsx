import React from 'react'
import type { Block } from '@/types'
import { Call } from './Call'
import { Facts } from './Facts'
import { Gallery } from './Gallery'
import { Placeholder } from './Placeholder'
import { Places } from './Places'
import { Points } from './Points'
import { Products } from './Products'
import { Prose } from './Prose'
import { Table } from './Table'
import { Trades } from './Trades'
import { Works } from './Works'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  call: Call,
  facts: Facts,
  gallery: Gallery,
  placeholder: Placeholder,
  places: Places,
  points: Points,
  products: Products,
  prose: Prose,
  table: Table,
  trades: Trades,
  works: Works,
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
