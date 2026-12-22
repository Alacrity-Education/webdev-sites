import React from 'react'

import { HomeHero, PageHero } from './site/Heroes'
import { Articles, Docs, Facts, Issues, Petals, Prose, Rows } from './site/Text'
import { Visit } from './site/Visit'

/** blockType in content/pages/*.json -> component. Each block draws its own section. */
const blocks = {
  articles: Articles,
  docs: Docs,
  facts: Facts,
  homeHero: HomeHero,
  issues: Issues,
  pageHero: PageHero,
  petals: Petals,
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
