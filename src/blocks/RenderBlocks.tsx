import React from 'react'
import type { Block } from '@/types'
import { BandBlock } from './Band/Component'
import { DocumentsBlock } from './Documents/Component'
import { FactsBlock } from './Facts/Component'
import { GalleryBlock } from './Gallery/Component'
import { ListBlock } from './List/Component'
import { PlaceholderBlock } from './Placeholder/Component'
import { PostsBlock } from './Posts/Component'
import { ProseBlock } from './Prose/Component'
import { SplitBlock } from './Split/Component'
import { TimelineBlock } from './Timeline/Component'
import { TrailPicksBlock } from './TrailPicks/Component'
import { TrailsBlock } from './Trails/Component'
import { VillageBlock } from './Village/Component'

/** `blockType` in content/pages/*.json → component. The fields are the component's props. */
const BLOCKS: Record<string, React.ComponentType<never>> = {
  band: BandBlock,
  documents: DocumentsBlock,
  facts: FactsBlock,
  gallery: GalleryBlock,
  list: ListBlock,
  placeholder: PlaceholderBlock,
  posts: PostsBlock,
  prose: ProseBlock,
  split: SplitBlock,
  timeline: TimelineBlock,
  trailPicks: TrailPicksBlock,
  trails: TrailsBlock,
  village: VillageBlock,
}

export const RenderBlocks: React.FC<{ blocks: Block[] }> = ({ blocks }) => (
  <>
    {blocks.map(({ blockType, ...props }, i) => {
      const Component = BLOCKS[blockType] as React.ComponentType<Record<string, unknown>> | undefined
      if (!Component) throw new Error(`content/pages: unknown blockType "${blockType}"`)
      return <Component key={i} {...props} />
    })}
  </>
)
