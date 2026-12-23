import React from 'react'
import type { Lang } from '@/i18n'
import type { Block } from '@/types'
import { Contact, Facts, Links, People } from './Firm'
import { Section } from './Section'
import { Services, Tiles } from './Services'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS: Record<string, unknown> = {
  contact: Contact,
  facts: Facts,
  links: Links,
  people: People,
  services: Services,
  text: Section,
  tiles: Tiles,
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
