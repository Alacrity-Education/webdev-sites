import React from 'react'

import { Contact, MapBlock } from './site/Contact'
import { Gallery } from './site/Gallery'
import { HomeHero, PageHero } from './site/Heroes'
import { HoursBlock } from './site/Hours'
import { OfferCards, Packages, StayOffers } from './site/Offers'
import { PoolPrices, PriceList, RoomPrices } from './site/Prices'
import { Cards, Facts, Prose, Rows, Source } from './site/Text'

/** blockType in content/pages/*.json -> component. Each block draws its own section. */
const blocks = {
  cards: Cards,
  contact: Contact,
  facts: Facts,
  gallery: Gallery,
  homeHero: HomeHero,
  hours: HoursBlock,
  map: MapBlock,
  offerCards: OfferCards,
  packages: Packages,
  pageHero: PageHero,
  poolPrices: PoolPrices,
  priceList: PriceList,
  prose: Prose,
  roomPrices: RoomPrices,
  rows: Rows,
  source: Source,
  stayOffers: StayOffers,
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
