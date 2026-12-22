import React from 'react'
import type { Block } from '@/types'
import { Cards } from './Cards'
import { Contact } from './Contact'
import { Figures } from './Figures'
import { Note, Placeholder } from './Notes'
import { Phases } from './Phases'
import { Prose } from './Prose'
import { Rows } from './Rows'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  cards: Cards,
  contact: Contact,
  figures: Figures,
  note: Note,
  phases: Phases,
  placeholder: Placeholder,
  prose: Prose,
  rows: Rows,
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
