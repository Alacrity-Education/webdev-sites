import React from 'react'
import type { Block } from '@/types'
import { Ask } from './Ask'
import { Branches } from './Branches'
import { BrandWall } from './BrandWall'
import { Documents } from './Documents'
import { Duo } from './Duo'
import { Facts } from './Facts'
import { Groups } from './Groups'
import { Links } from './Links'
import { Ordering } from './Ordering'
import { Placeholder } from './Placeholder'
import { Prose } from './Prose'
import { Search } from './Search'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  ask: Ask,
  branches: Branches,
  brandwall: BrandWall,
  documents: Documents,
  duo: Duo,
  facts: Facts,
  groups: Groups,
  links: Links,
  ordering: Ordering,
  placeholder: Placeholder,
  prose: Prose,
  search: Search,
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
