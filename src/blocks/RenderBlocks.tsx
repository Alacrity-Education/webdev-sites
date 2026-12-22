import React from 'react'

import { Contacts, MapBlock } from './site/Contact'
import { Gallery } from './site/Gallery'
import { HomeHero, PageHero } from './site/Heroes'
import { Table } from './site/Table'
import { Cards, Prose, Rows, Source } from './site/Text'

/** blockType in content/pages/*.json -> component. Each block draws its own section. */
const blocks = {
  cards: Cards,
  contacts: Contacts,
  gallery: Gallery,
  homeHero: HomeHero,
  map: MapBlock,
  pageHero: PageHero,
  prose: Prose,
  rows: Rows,
  source: Source,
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
