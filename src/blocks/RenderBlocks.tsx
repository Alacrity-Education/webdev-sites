import React from 'react'
import type { Block } from '@/types'
import { Cards } from './Cards'
import { ContactBand } from './ContactBand'
import { Facts } from './Facts'
import { Issues } from './Issues'
import { Links } from './Links'
import { Names } from './Names'
import { News } from './News'
import { Note } from './Note'
import { Recipe } from './Recipe'
import { Rows } from './Rows'
import { Sections } from './Sections'
import { Split } from './Split'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  cards: Cards,
  contactBand: ContactBand,
  facts: Facts,
  issues: Issues,
  links: Links,
  names: Names,
  news: News,
  note: Note,
  recipe: Recipe,
  rows: Rows,
  sections: Sections,
  split: Split,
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
