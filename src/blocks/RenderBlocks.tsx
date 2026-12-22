import React from 'react'

import type { Block, Lang } from '@/site/types'
import * as B from './blocks'

/** `blockType` in content/pages*.json → component in ./blocks.tsx. The block's
 *  other fields are that component's props. */
const components = {
  documents: B.Documents,
  facts: B.Facts,
  gallery: B.Gallery,
  homeHero: B.HomeHero,
  legendTeaser: B.LegendTeaser,
  legends: B.Legends,
  list: B.List,
  mapImage: B.MapImage,
  news: B.News,
  pageHead: B.PageHead,
  permit: B.Permit,
  plan: B.Plan,
  plants: B.Plants,
  prose: B.Prose,
  split: B.Split,
  table: B.Table,
  trails: B.Trails,
} as unknown as Record<string, React.FC<Record<string, unknown>>>

export const RenderBlocks: React.FC<{ blocks: Block[]; lang: Lang }> = ({ blocks, lang }) => (
  <>
    {blocks.map(({ blockType, ...props }, i) => {
      const Component = components[blockType]
      if (!Component) throw new Error(`RenderBlocks: unknown blockType "${blockType}"`)
      return <Component key={i} {...props} lang={lang} />
    })}
  </>
)
