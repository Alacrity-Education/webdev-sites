import React from 'react'

import { Christmas } from './site/Christmas'
import { Contact, MapBlock } from './site/Contact'
import { Gallery } from './site/Gallery'
import { HomeHero, PageHero } from './site/Heroes'
import { Cards, Facts, PriceList, Prose, Rows } from './site/Text'

/** blockType in content/pages/*.json -> component. Each block draws its own section. */
const blocks = {
  cards: Cards,
  christmas: Christmas,
  contact: Contact,
  facts: Facts,
  gallery: Gallery,
  homeHero: HomeHero,
  map: MapBlock,
  pageHero: PageHero,
  priceList: PriceList,
  prose: Prose,
  rows: Rows,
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
