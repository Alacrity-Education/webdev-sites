import React from 'react'

import * as B from '@/car/blocks'
import type { Block } from '@/car/types'

/** `blockType` in content/pages/*.json → component in src/car/blocks.tsx. The
 *  block's other fields are that component's props. */
const components = {
  activities: B.ActivityList,
  archive: B.Archive,
  articles: B.ArticleList,
  cards: B.Cards,
  facts: B.Facts,
  gallery: B.Gallery,
  homeHero: B.HomeHero,
  linkGroups: B.LinkGroups,
  notice: B.Notice,
  pageHead: B.PageHead,
  prose: B.Prose,
  routes: B.Routes,
  split: B.Split,
  steps: B.Steps,
  table: B.Table,
  tasks: B.Tasks,
} as unknown as Record<string, React.FC<Record<string, unknown>>>

export const RenderBlocks: React.FC<{ blocks: Block[] }> = ({ blocks }) => (
  <>
    {blocks.map(({ blockType, ...props }, i) => {
      const Component = components[blockType]
      if (!Component) throw new Error(`RenderBlocks: unknown blockType "${blockType}"`)
      return <Component key={i} {...props} />
    })}
  </>
)
