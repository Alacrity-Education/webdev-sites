import React from 'react'
import type { Lang } from '@/i18n'
import type { Block } from '@/types'
import { Clients, Contact, Links, People, Points } from './Firm'
import { Detail, Offers } from './Offers'
import { Section } from './Section'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS: Record<string, unknown> = {
  clients: Clients,
  contact: Contact,
  detail: Detail,
  links: Links,
  offers: Offers,
  people: People,
  points: Points,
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
