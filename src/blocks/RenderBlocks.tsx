import React from 'react'
import type { Block } from '@/types'
import { Applications } from './Applications'
import { Call } from './Call'
import { Catalogue } from './Catalogue'
import { Facts } from './Facts'
import { Links } from './Links'
import { Pair } from './Pair'
import { Placeholder } from './Placeholder'
import { Points } from './Points'
import { Prose } from './Prose'
import { Table } from './Table'
import { Tiles } from './Tiles'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  applications: Applications,
  call: Call,
  catalogue: Catalogue,
  facts: Facts,
  links: Links,
  pair: Pair,
  placeholder: Placeholder,
  points: Points,
  prose: Prose,
  table: Table,
  tiles: Tiles,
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
