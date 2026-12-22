import React from 'react'

import {
  Council,
  Directory,
  Docs,
  Fees,
  HomeHero,
  Leaves,
  Motto,
  Notaries,
  Offices,
  PageHero,
  Payment,
  Prose,
  Roster,
  Rows,
  Steps,
} from './site/blocks'

/** blockType in content/pages/*.json -> component. Each block draws its own section. */
const blocks = {
  council: Council,
  directory: Directory,
  docs: Docs,
  fees: Fees,
  homeHero: HomeHero,
  leaves: Leaves,
  motto: Motto,
  notaries: Notaries,
  offices: Offices,
  pageHero: PageHero,
  payment: Payment,
  prose: Prose,
  roster: Roster,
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
