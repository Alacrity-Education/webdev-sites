import React from 'react'

import { Contact } from './site/Contact'
import { HomeHero, PageHero } from './site/Heroes'
import { Dated, Docs, Figures, Jump, News, Quick, SubNav, Table } from './site/Lists'
import { Council, Members, Principles, Tree } from './site/Organisation'
import { Cards, Lists, People, Prose, Rows } from './site/Text'

/** blockType in content/pages/*.json -> component. Each block draws its own section. */
const blocks = {
  cards: Cards,
  contact: Contact,
  council: Council,
  dated: Dated,
  docs: Docs,
  figures: Figures,
  homeHero: HomeHero,
  jump: Jump,
  lists: Lists,
  members: Members,
  news: News,
  pageHero: PageHero,
  people: People,
  principles: Principles,
  prose: Prose,
  quick: Quick,
  rows: Rows,
  subnav: SubNav,
  table: Table,
  tree: Tree,
}

export type Block = { blockType: keyof typeof blocks } & Record<string, unknown>

export const RenderBlocks: React.FC<{ blocks: Block[]; slug?: string }> = ({ blocks: layout, slug }) => (
  <>
    {layout.map(({ blockType, ...props }, i) => {
      const Component = blocks[blockType] as unknown as
        | React.ComponentType<Record<string, unknown>>
        | undefined
      if (!Component) throw new Error(`Unknown blockType "${blockType}" in content/pages`)
      return <Component key={i} {...props} {...(blockType === 'subnav' ? { slug } : {})} />
    })}
  </>
)
