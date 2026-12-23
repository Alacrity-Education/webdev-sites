import React from 'react'
import type { Lang } from '@/i18n'
import type { Block } from '@/types'
import { Band, Contact } from './Firm'
import { Audiences, Domains, Facts, List, News, Partners, Services } from './Lists'
import { Picked, Projects, Single } from './Projects'
import { Section } from './Section'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS: Record<string, unknown> = {
  audiences: Audiences,
  band: Band,
  contact: Contact,
  domains: Domains,
  facts: Facts,
  list: List,
  news: News,
  partners: Partners,
  picked: Picked,
  project: Single,
  projects: Projects,
  services: Services,
  text: Section,
}

export const RenderBlocks: React.FC<{ blocks: Block[]; lang: Lang }> = ({ blocks, lang }) => (
  <>
    {blocks.map(({ blockType, ...props }, i) => {
      const Component = BLOCKS[blockType] as React.ComponentType<Record<string, unknown>> | undefined
      if (!Component) throw new Error(`content/pages: unknown blockType "${blockType}"`)
      return <Component key={i} {...props} lang={lang} />
    })}
  </>
)
