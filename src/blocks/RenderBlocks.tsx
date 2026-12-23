import React from 'react'
import type { Block } from '@/types'
import { Aims } from './Aims'
import { Columns } from './Columns'
import { Company } from './Company'
import { Departments } from './Departments'
import { Map } from './Map'
import { Offer } from './Offer'
import { Placeholders } from './Placeholders'
import { Split } from './Split'
import { Supplies } from './Supplies'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  aims: Aims,
  columns: Columns,
  company: Company,
  departments: Departments,
  map: Map,
  offer: Offer,
  placeholders: Placeholders,
  split: Split,
  supplies: Supplies,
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
