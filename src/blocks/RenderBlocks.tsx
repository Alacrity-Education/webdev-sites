import React from 'react'

import { Agenda, Upcoming } from './casa/Agenda'
import { HomeHero, PageHero } from './casa/Heroes'
import { Academicians, Docs, Facts, Prose, Quote, Rows, TextCards } from './casa/Text'
import { Visit } from './casa/Visit'

/** blockType in content/pages/*.json -> component. Each block draws its own section. */
const blocks = {
  academicians: Academicians,
  agenda: Agenda,
  cards: TextCards,
  docs: Docs,
  facts: Facts,
  homeHero: HomeHero,
  pageHero: PageHero,
  prose: Prose,
  quote: Quote,
  rows: Rows,
  upcoming: Upcoming,
  visit: Visit,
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
