import React from 'react'

import { Contact } from './arte/Contact'
import { Articles, Facts, Gallery, Places, Prose, Rows } from './arte/Text'
import { HomeHero, PageHero, Profiles } from './arte/Heroes'
import { Notices } from './arte/Notices'
import { Teachers } from './arte/Teachers'

/** blockType in content/pages/*.json -> component. Each block draws its own section. */
const blocks = {
  articles: Articles,
  contact: Contact,
  facts: Facts,
  gallery: Gallery,
  homeHero: HomeHero,
  notices: Notices,
  pageHero: PageHero,
  places: Places,
  profiles: Profiles,
  prose: Prose,
  rows: Rows,
  teachers: Teachers,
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
