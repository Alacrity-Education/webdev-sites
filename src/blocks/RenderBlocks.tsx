import React from 'react'
import type { Block, Lang } from '@/types'
import { Entries } from './Entries'
import { Facts } from './Facts'
import { Letters } from './Letters'
import { Logos } from './Logos'
import { Note } from './Note'
import { Notices } from './Notices'
import { Partners } from './Partners'
import { Placeholder } from './Placeholder'
import { Projects } from './Projects'
import { Prose } from './Prose'
import { Split } from './Split'
import { Table } from './Table'
import { Tiles } from './Tiles'
import { Works } from './Works'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  entries: Entries,
  facts: Facts,
  letters: Letters,
  logos: Logos,
  note: Note,
  notices: Notices,
  partners: Partners,
  placeholder: Placeholder,
  projects: Projects,
  prose: Prose,
  split: Split,
  table: Table,
  tiles: Tiles,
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
