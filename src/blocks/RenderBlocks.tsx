import React from 'react'

import { Accounts, Contact } from './serafim/Contact'
import { HomeHero, PageHero } from './serafim/Heroes'
import { LatestNews, NewsArchive } from './serafim/News'
import { Cards, Figures, Gallery, Projects, Prose, Rows } from './serafim/Text'

/** blockType in content/pages/*.json -> component. Each block draws its own section. */
const blocks = {
  accounts: Accounts,
  cards: Cards,
  contact: Contact,
  figures: Figures,
  gallery: Gallery,
  homeHero: HomeHero,
  latestNews: LatestNews,
  newsArchive: NewsArchive,
  pageHero: PageHero,
  projects: Projects,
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
