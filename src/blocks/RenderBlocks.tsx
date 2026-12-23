import React from 'react'
import type { Block, Lang } from '@/types'
import { Columns, Facts, PlaceholderBlock, Prose, QuoteBlock } from './Text'
import { ContactBand } from './ContactBand'
import { Groups, Tiles } from './ServiceLists'
import { Letters, Projects, Videos, Works } from './Works'
import { Presentation, Systems } from './Presentation'
import { ServicePage } from './ServicePage'

/** `blockType` in content/pages/*.json → component. The other fields, and the language, are the component's props. */
const BLOCKS = {
  columns: Columns,
  contact: ContactBand,
  facts: Facts,
  groups: Groups,
  letters: Letters,
  placeholder: PlaceholderBlock,
  presentation: Presentation,
  projects: Projects,
  prose: Prose,
  quote: QuoteBlock,
  service: ServicePage,
  systems: Systems,
  tiles: Tiles,
  videos: Videos,
  works: Works,
} as unknown as Record<string, React.ComponentType<Record<string, unknown>>>

export const RenderBlocks: React.FC<{ blocks: Block[]; lang: Lang }> = ({ blocks, lang }) => (
  <>
    {blocks.map(({ blockType, ...props }, i) => {
      const Component = BLOCKS[blockType]
      if (!Component) throw new Error(`content/pages: unknown blockType "${blockType}"`)
      return <Component key={i} {...props} lang={lang} />
    })}
  </>
)
