import React from 'react'
import type { Block } from '@/types'
import { Catalog } from './Catalog'
import { Entries } from './Entries'
import { Facts } from './Facts'
import { Files } from './Files'
import { Finder } from './Finder'
import { Gallery } from './Gallery'
import { Links } from './Links'
import { Members } from './Members'
import { News } from './News'
import { People } from './People'
import { Placeholder } from './Placeholder'
import { Points } from './Points'
import { Prose } from './Prose'
import { Quote } from './Quote'
import { Split } from './Split'
import { Subnav } from './Subnav'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  catalog: Catalog,
  entries: Entries,
  facts: Facts,
  files: Files,
  finder: Finder,
  gallery: Gallery,
  links: Links,
  members: Members,
  news: News,
  people: People,
  placeholder: Placeholder,
  points: Points,
  prose: Prose,
  quote: Quote,
  split: Split,
  subnav: Subnav,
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
