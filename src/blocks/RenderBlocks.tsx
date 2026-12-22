import React from 'react'

import {
  Cards,
  Contact,
  Directory,
  Docs,
  Gallery,
  HomeHero,
  PageHero,
  People,
  Prose,
  Register,
  Rows,
  Steps,
  Table,
} from './site/blocks'

/** blockType in content/pages/*.json -> component. Each block draws its own section. */
const blocks = {
  cards: Cards,
  contact: Contact,
  directory: Directory,
  docs: Docs,
  gallery: Gallery,
  homeHero: HomeHero,
  pageHero: PageHero,
  people: People,
  prose: Prose,
  register: Register,
  rows: Rows,
  steps: Steps,
  table: Table,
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
