import React from 'react'

import { Agenda, HomeAgenda } from './site/Agenda'
import { HomeHero, PageHero } from './site/Heroes'
import { Docs, Festivals, Groups, Official, Prose, Rows, Spaces, Timeline } from './site/Text'
import { Visit } from './site/Visit'

/** blockType in content/pages/*.json -> component. Each block draws its own section. */
const blocks = {
  agenda: Agenda,
  docs: Docs,
  festivals: Festivals,
  groups: Groups,
  homeHero: HomeHero,
  nextEvent: HomeAgenda,
  official: Official,
  pageHero: PageHero,
  prose: Prose,
  rows: Rows,
  spaces: Spaces,
  timeline: Timeline,
  visit: Visit,
}

export type Block = { blockType: keyof typeof blocks } & Record<string, unknown>

export const RenderBlocks: React.FC<{ blocks: Block[] }> = ({ blocks: layout }) => (
  <>
    {layout.map(({ blockType, ...props }, i) => {
      const Component = blocks[blockType] as unknown as
        | React.ComponentType<Record<string, unknown>>
        | undefined
      if (!Component) throw new Error(`Unknown blockType "${blockType}" in content/pages`)
      return <Component key={i} {...props} />
    })}
  </>
)
