import React from 'react'

import type { Lang } from '@/site/content'

import { Contact } from './site/Contact'
import { Gallery } from './site/Gallery'
import { HomeHero, PageHero } from './site/Heroes'
import { Offers } from './site/Offers'
import { Cards, Distances, Prices, Prose, Rows, Source } from './site/Text'

/** blockType in content/pages/*.json -> component. Each block draws its own section. */
const blocks = {
  cards: Cards,
  contact: Contact,
  distances: Distances,
  gallery: Gallery,
  homeHero: HomeHero,
  offers: Offers,
  pageHero: PageHero,
  prices: Prices,
  prose: Prose,
  rows: Rows,
  source: Source,
}

export type Block = { blockType: keyof typeof blocks } & Record<string, unknown>

export const RenderBlocks: React.FC<{ blocks: Block[]; lang: Lang }> = ({ blocks: layout, lang }) => (
  <>
    {layout.map(({ blockType, ...props }, i) => {
      const Component = blocks[blockType] as unknown as React.ComponentType<Record<string, unknown>> | undefined
      if (!Component) throw new Error(`Unknown blockType "${blockType}" in content/pages`)
      return <Component key={i} {...props} lang={lang} />
    })}
  </>
)
