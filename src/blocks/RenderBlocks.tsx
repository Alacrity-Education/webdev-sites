import React from 'react'
import type { Block } from '@/types'
import { Facts } from './Facts'
import { Gallery } from './Gallery'
import { Groups } from './Groups'
import { Market } from './Market'
import { Placeholder } from './Placeholder'
import { Prose } from './Prose'
import { Sign } from './Sign'
import { Split } from './Split'
import { Table } from './Table'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  facts: Facts,
  gallery: Gallery,
  groups: Groups,
  market: Market,
  placeholder: Placeholder,
  prose: Prose,
  sign: Sign,
  split: Split,
  table: Table,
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
