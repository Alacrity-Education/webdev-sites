import React from 'react'

import { Agenda } from './casa/Agenda'
import { HomeHero, PageHero } from './casa/Heroes'
import { Feature, Gallery, Groups, Prices, Prose, Rows } from './casa/Text'
import { Places, Visit } from './casa/Visit'

/** blockType in content/pages/*.json -> component. Each block draws its own section. */
const blocks = {
  agenda: Agenda,
  feature: Feature,
  gallery: Gallery,
  groups: Groups,
  homeHero: HomeHero,
  pageHero: PageHero,
  places: Places,
  prices: Prices,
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
