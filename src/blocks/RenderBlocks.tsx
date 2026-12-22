import React from 'react'
import type { Block } from '@/types'
import { Entries } from './Entries'
import { Facts } from './Facts'
import { Figures } from './Figures'
import { Files } from './Files'
import { Gallery } from './Gallery'
import { Links } from './Links'
import { Members } from './Members'
import { News } from './News'
import { People } from './People'
import { Placeholder } from './Placeholder'
import { Points } from './Points'
import { Prose } from './Prose'
import { Sectors } from './Sectors'
import { Split } from './Split'
import { Topics } from './Topics'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  entries: Entries,
  facts: Facts,
  figures: Figures,
  files: Files,
  gallery: Gallery,
  links: Links,
  members: Members,
  news: News,
  people: People,
  placeholder: Placeholder,
  points: Points,
  prose: Prose,
  sectors: Sectors,
  split: Split,
  topics: Topics,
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
