import React from 'react'
import type { Block } from '@/types'
import { Album } from './Album'
import { Call } from './Call'
import { Cells } from './Cells'
import { Facts } from './Facts'
import { Model } from './Model'
import { Offers } from './Offers'
import { Placeholder } from './Placeholder'
import { Points } from './Points'
import { Prose } from './Prose'
import { Split } from './Split'
import { Steps } from './Steps'
import { Table } from './Table'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  album: Album,
  call: Call,
  cells: Cells,
  facts: Facts,
  model: Model,
  offers: Offers,
  placeholder: Placeholder,
  points: Points,
  prose: Prose,
  split: Split,
  steps: Steps,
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
