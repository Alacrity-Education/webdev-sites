import React from 'react'
import type { Block } from '@/types'
import { Brands } from './Brands'
import { Columns } from './Columns'
import { Facts } from './Facts'
import { Gallery } from './Gallery'
import { Machines } from './Machines'
import { Notice } from './Notice'
import { Placeholder } from './Placeholder'
import { Prices } from './Prices'
import { Prose } from './Prose'
import { Split } from './Split'
import { Team } from './Team'
import { WorkTypes } from './WorkTypes'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  brands: Brands,
  columns: Columns,
  facts: Facts,
  gallery: Gallery,
  machines: Machines,
  notice: Notice,
  placeholder: Placeholder,
  prices: Prices,
  prose: Prose,
  split: Split,
  team: Team,
  worktypes: WorkTypes,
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
