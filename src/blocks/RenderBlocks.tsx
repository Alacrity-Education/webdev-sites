import React from 'react'
import type { Block } from '@/types'
import { Cards } from './Cards'
import { Facts } from './Facts'
import { Feature } from './Feature'
import { Legend } from './Legend'
import { Names } from './Names'
import { Photos } from './Photos'
import { Placeholder } from './Placeholder'
import { Prose } from './Prose'
import { Rails } from './Rails'
import { Specs } from './Specs'
import { Steps } from './Steps'
import { Suppliers } from './Suppliers'
import { Systems } from './Systems'
import { Table } from './Table'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  cards: Cards,
  facts: Facts,
  feature: Feature,
  legend: Legend,
  names: Names,
  photos: Photos,
  placeholder: Placeholder,
  prose: Prose,
  rails: Rails,
  specs: Specs,
  steps: Steps,
  suppliers: Suppliers,
  systems: Systems,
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
