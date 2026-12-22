import React from 'react'

import { Agenda, HomeAgenda } from './site/Agenda'
import { HomeHero, PageHero } from './site/Heroes'
import { Cards, Gallery, Hall, LinkList, Prose, Rows, Timeline } from './site/Text'
import { Visit } from './site/Visit'

/** blockType in content/pages/*.json -> component. Each block draws its own section. */
const blocks = {
  agenda: Agenda,
  cards: Cards,
  gallery: Gallery,
  hall: Hall,
  homeAgenda: HomeAgenda,
  homeHero: HomeHero,
  linkList: LinkList,
  pageHero: PageHero,
  prose: Prose,
  rows: Rows,
  timeline: Timeline,
  visit: Visit,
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
