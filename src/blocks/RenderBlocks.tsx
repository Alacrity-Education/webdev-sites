import React from 'react'
import type { Block, Lang } from '@/types'
import { Columns } from './Columns'
import { Facts } from './Facts'
import { Gallery } from './Gallery'
import { Kinds } from './Kinds'
import { Note } from './Note'
import { Placeholder } from './Placeholder'
import { Split } from './Split'
import { Works } from './Works'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  columns: Columns,
  facts: Facts,
  gallery: Gallery,
  kinds: Kinds,
  note: Note,
  placeholder: Placeholder,
  split: Split,
  works: Works,
} as unknown as Record<string, React.ComponentType<Record<string, unknown>>>

export const RenderBlocks: React.FC<{ blocks: Block[]; lang: Lang }> = ({ blocks, lang }) => (
  <>
    {blocks.map(({ blockType, ...props }, i) => {
      const Component = BLOCKS[blockType]
      if (!Component) throw new Error(`content/pages: unknown blockType "${blockType}"`)
      return <Component key={i} lang={lang} {...props} />
    })}
  </>
)
