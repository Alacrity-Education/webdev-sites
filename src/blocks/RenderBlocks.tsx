import React from 'react'

import { Contact } from './site/Contact'
import { Accounts } from './site/Accounts'
import { Gallery, Hours, Phones, Quote } from './site/Extras'
import { HomeHero, PageHero } from './site/Heroes'
import { Cards, Lists, Prose, Rows, Steps } from './site/Text'

/** blockType in content/pages/*.json -> component. Each block draws its own section. */
const blocks = {
  accounts: Accounts,
  cards: Cards,
  contact: Contact,
  gallery: Gallery,
  homeHero: HomeHero,
  lists: Lists,
  hours: Hours,
  pageHero: PageHero,
  phones: Phones,
  prose: Prose,
  quote: Quote,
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
