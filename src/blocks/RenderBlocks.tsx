import React from 'react'
import type { Lang } from '@/i18n'
import type { Block } from '@/types'
import { Company, Contact, Documents, Facts, Partners, People, Points, Years } from './Parts'
import { Section } from './Section'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS: Record<string, unknown> = {
  company: Company,
  contact: Contact,
  documents: Documents,
  facts: Facts,
  partners: Partners,
  people: People,
  points: Points,
  text: Section,
  years: Years,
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
