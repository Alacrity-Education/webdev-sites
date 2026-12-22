import React from 'react'

import { HomeHero, PageHero } from './site/Heroes'
import { LatestNews, NewsArchive } from './site/News'
import { Band, Figures, Members, People, Points, Prose, Rows } from './site/Text'

/** blockType in content/pages/*.json -> component. Each block draws its own section. */
const blocks = {
  band: Band,
  figures: Figures,
  homeHero: HomeHero,
  latestNews: LatestNews,
  members: Members,
  newsArchive: NewsArchive,
  pageHero: PageHero,
  people: People,
  points: Points,
  prose: Prose,
  rows: Rows,
}

export type Block = { blockType: keyof typeof blocks } & Record<string, unknown>

export const RenderBlocks: React.FC<{ blocks: Block[] }> = ({ blocks: layout }) => (
  <>
    {layout.map(({ blockType, ...props }, i) => {
      const Component = blocks[blockType] as
        | React.ComponentType<Record<string, unknown>>
        | undefined
      if (!Component) throw new Error(`Unknown blockType "${blockType}" in content/pages`)
      return <Component key={i} {...props} />
    })}
  </>
)
