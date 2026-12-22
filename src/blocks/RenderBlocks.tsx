import React from 'react'

import { Contact } from './site/Contact'
import { HomeHero, PageHero, Picture } from './site/Heroes'
import { Calendar, Clubs, LastCompetitions, Tasks } from './site/Lists'
import { Cards, Docs, Lists, Prose, Rows, Steps, Table } from './site/Text'

/** blockType in content/pages/*.json -> component. Each block draws its own section. */
const blocks = {
  calendar: Calendar,
  cards: Cards,
  clubs: Clubs,
  contact: Contact,
  docs: Docs,
  homeHero: HomeHero,
  lastCompetitions: LastCompetitions,
  lists: Lists,
  pageHero: PageHero,
  picture: Picture,
  prose: Prose,
  rows: Rows,
  steps: Steps,
  table: Table,
  tasks: Tasks,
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
