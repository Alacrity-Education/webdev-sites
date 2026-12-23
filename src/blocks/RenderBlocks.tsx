import React from 'react'
import type { Block } from '@/types'
import { Brands } from './Brands'
import { Cards } from './Cards'
import { Categories } from './Categories'
import { Checklist } from './Checklist'
import { Columns } from './Columns'
import { Facts } from './Facts'
import { Gallery } from './Gallery'
import { Index } from './Index'
import { Model } from './Model'
import { Notice } from './Notice'
import { People } from './People'
import { Placeholder } from './Placeholder'
import { Prose } from './Prose'
import { Split } from './Split'
import { Table, Tables } from './Tables'
import { Toc } from './Toc'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  brands: Brands,
  cards: Cards,
  categories: Categories,
  checklist: Checklist,
  columns: Columns,
  facts: Facts,
  gallery: Gallery,
  index: Index,
  model: Model,
  notice: Notice,
  people: People,
  placeholder: Placeholder,
  prose: Prose,
  split: Split,
  table: Table,
  tables: Tables,
  toc: Toc,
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
