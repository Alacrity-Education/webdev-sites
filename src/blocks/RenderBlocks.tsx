import React from 'react'

import { Agenda } from './cmc/Agenda'
import { HomeHero, PageHero } from './cmc/Heroes'
import { Articles, Courses, Docs, Facts, Gallery, People, Prose, Rows, TextCards } from './cmc/Text'
import { Visit } from './cmc/Visit'

/** blockType in content/pages/*.json -> component. Each block draws its own section. */
const blocks = {
  agenda: Agenda,
  articles: Articles,
  cards: TextCards,
  courses: Courses,
  docs: Docs,
  facts: Facts,
  gallery: Gallery,
  homeHero: HomeHero,
  pageHero: PageHero,
  people: People,
  prose: Prose,
  rows: Rows,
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
