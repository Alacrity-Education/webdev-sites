import React from 'react'

import { Contact } from './site/Contact'
import { Areas, Funding, Gallery, HomeCards, NameBand } from './site/Extras'
import { HomeHero, PageHero } from './site/Heroes'
import { Cards, Faq, Lists, Prose, Rows, Steps } from './site/Text'

/** blockType in content/pages/*.json -> component. Each block draws its own section. */
const blocks = {
  areas: Areas,
  cards: Cards,
  contact: Contact,
  faq: Faq,
  funding: Funding,
  gallery: Gallery,
  homeCards: HomeCards,
  homeHero: HomeHero,
  lists: Lists,
  nameBand: NameBand,
  pageHero: PageHero,
  prose: Prose,
  rows: Rows,
  steps: Steps,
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
