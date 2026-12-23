import React from 'react'
import type { Lang } from '@/i18n'
import type { Block } from '@/types'
import { Clients, Contact, Facts, Points } from './Firm'
import { Section } from './Section'
import { Areas, Services } from './Services'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS: Record<string, unknown> = {
  areas: Areas,
  clients: Clients,
  contact: Contact,
  facts: Facts,
  points: Points,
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
