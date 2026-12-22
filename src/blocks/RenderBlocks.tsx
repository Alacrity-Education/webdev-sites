import React from 'react'

import { Agenda } from './ccs/Agenda'
import { ClubCards } from './ccs/ClubCards'
import { HallCards, HallList } from './ccs/Halls'
import { HomeHero, PageHero } from './ccs/Heroes'
import { Callout, Courses, Docs, Names, People, Prose, Rows, TextCards } from './ccs/Text'
import { Visit } from './ccs/Visit'

/** blockType in content/pages/*.json -> component. Each block draws its own section. */
const blocks = {
  agenda: Agenda,
  callout: Callout,
  clubCards: ClubCards,
  courses: Courses,
  docs: Docs,
  hallCards: HallCards,
  hallList: HallList,
  homeHero: HomeHero,
  names: Names,
  pageHero: PageHero,
  people: People,
  prose: Prose,
  rows: Rows,
  textCards: TextCards,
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
