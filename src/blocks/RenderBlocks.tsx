import React from 'react'
import type { Block, Lang } from '@/types'
import { Cards } from './Cards'
import { Facts } from './Facts'
import { Kinds } from './Kinds'
import { Lists } from './Lists'
import { Members } from './Members'
import { Note } from './Note'
import { Placeholder } from './Placeholder'
import { Projects } from './Projects'
import { Prose } from './Prose'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  cards: Cards,
  facts: Facts,
  kinds: Kinds,
  lists: Lists,
  members: Members,
  note: Note,
  placeholder: Placeholder,
  projects: Projects,
  prose: Prose,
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
