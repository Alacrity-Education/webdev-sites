import React from 'react'

import { Contact, MapBlock } from './site/Contact'
import { Gallery } from './site/Gallery'
import { HomeHero, PageHero } from './site/Heroes'
import { Holes } from './site/Holes'
import { Dates, Prices, Seasons } from './site/Lists'
import { Cards, Prose, Rows, Source } from './site/Text'

/** blockType in content/pages/*.json -> component. Each block draws its own section. */
const blocks = {
  cards: Cards,
  contact: Contact,
  dates: Dates,
  gallery: Gallery,
  holes: Holes,
  homeHero: HomeHero,
  map: MapBlock,
  pageHero: PageHero,
  prices: Prices,
  prose: Prose,
  rows: Rows,
  seasons: Seasons,
  source: Source,
}

export type Block = { blockType: keyof typeof blocks } & Record<string, unknown>

export const RenderBlocks: React.FC<{ blocks: Block[] }> = ({ blocks: layout }) => (
  <>
    {layout.map(({ blockType, ...props }, i) => {
      const Component = blocks[blockType] as unknown as React.ComponentType<Record<string, unknown>> | undefined
      if (!Component) throw new Error(`Unknown blockType "${blockType}" in content/pages`)
      return <Component key={i} {...props} />
    })}
  </>
)
