import React from 'react'
import type { Block } from '@/types'
import { Docs } from './Docs'
import { Facts } from './Facts'
import { Model } from './Model'
import { Pair } from './Pair'
import { Photos } from './Photos'
import { Placeholder } from './Placeholder'
import { Prose } from './Prose'
import { Range } from './Range'
import { Table } from './Table'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  docs: Docs,
  facts: Facts,
  model: Model,
  pair: Pair,
  photos: Photos,
  placeholder: Placeholder,
  prose: Prose,
  range: Range,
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
