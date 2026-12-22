import React from 'react'

import { Contact } from './site/Contact'
import { Gallery } from './site/Gallery'
import { HomeHero, PageHero } from './site/Heroes'
import { Days } from './site/Days'
import { Quote } from './site/Quote'
import { Cards, Facts, Prose, Rows, Source } from './site/Text'

/** blockType in content/pages/*.json -> component. Each block draws its own section. */
const blocks = {
  cards: Cards,
  contact: Contact,
  days: Days,
  facts: Facts,
  gallery: Gallery,
  homeHero: HomeHero,
  pageHero: PageHero,
  prose: Prose,
  quote: Quote,
  rows: Rows,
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
