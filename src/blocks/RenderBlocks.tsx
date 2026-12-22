import React from 'react'

import { Contact } from './site/Contact'
import { HomeHero, PageHero } from './site/Heroes'
import { Project, ProjectList } from './site/Projects'
import { Cards, Faq, Lists, People, Prose, Quotes, Rows, Steps } from './site/Text'

/** blockType in content/pages/*.json -> component. Each block draws its own section. */
const blocks = {
  cards: Cards,
  contact: Contact,
  faq: Faq,
  homeHero: HomeHero,
  lists: Lists,
  pageHero: PageHero,
  people: People,
  project: Project,
  projectList: ProjectList,
  prose: Prose,
  quotes: Quotes,
  rows: Rows,
  steps: Steps,
}

export type Block = { blockType: keyof typeof blocks } & Record<string, unknown>

export const RenderBlocks: React.FC<{ blocks: Block[]; slug?: string }> = ({ blocks: layout, slug }) => (
  <>
    {layout.map(({ blockType, ...props }, i) => {
      const Component = blocks[blockType] as unknown as
        | React.ComponentType<Record<string, unknown>>
        | undefined
      if (!Component) throw new Error(`Unknown blockType "${blockType}" in content/pages`)
      return <Component key={i} {...props} {...(blockType === 'project' ? { slug } : {})} />
    })}
  </>
)
