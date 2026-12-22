import React from 'react'

import { Board, Courts, Executors, Gallery, HomeHero } from './site/Chamber'
import { Contact } from './site/Contact'
import { PageHero } from './site/Heroes'
import { Dated, Laws, News, Quick, Table } from './site/Lists'
import { Cards, Lists, Prose, Rows } from './site/Text'

/** blockType in content/pages/*.json -> component. Each block draws its own section. */
const blocks = {
  board: Board,
  cards: Cards,
  contact: Contact,
  courts: Courts,
  dated: Dated,
  executors: Executors,
  gallery: Gallery,
  homeHero: HomeHero,
  laws: Laws,
  lists: Lists,
  news: News,
  pageHero: PageHero,
  prose: Prose,
  quick: Quick,
  rows: Rows,
  table: Table,
}

export type Block = { blockType: keyof typeof blocks } & Record<string, unknown>

export const RenderBlocks: React.FC<{ blocks: Block[] }> = ({ blocks: layout }) => (
  <>
    {layout.map(({ blockType, ...props }, i) => {
      const Component = blocks[blockType] as unknown as
        | React.ComponentType<Record<string, unknown>>
        | undefined
      if (!Component) throw new Error(`Unknown blockType "${blockType}" in content/pages`)
      return <Component key={i} {...props} />
    })}
  </>
)
