import React from 'react'
import type { Block } from '@/types'
import { Cards, Documents } from './Cards'
import { Contact, PhonesBlock } from './Contact'
import { DoctorsBlock } from './Doctors'
import { News } from './News'
import { ServicesBlock, SpecialtiesBlock } from './Services'
import { Clauses, Facts, List, Placeholder, Split, Text } from './Simple'
import { Visit } from './Visit'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS: Record<string, unknown> = {
  cards: Cards,
  clauses: Clauses,
  contact: Contact,
  doctors: DoctorsBlock,
  documents: Documents,
  facts: Facts,
  list: List,
  news: News,
  phones: PhonesBlock,
  placeholder: Placeholder,
  services: ServicesBlock,
  specialties: SpecialtiesBlock,
  split: Split,
  text: Text,
  visit: Visit,
}

export const RenderBlocks: React.FC<{ blocks: Block[] }> = ({ blocks }) => (
  <>
    {blocks.map(({ blockType, ...props }, i) => {
      const Component = BLOCKS[blockType] as React.ComponentType<Record<string, unknown>> | undefined
      if (!Component) throw new Error(`content/pages: unknown blockType "${blockType}"`)
      return <Component key={i} {...props} />
    })}
  </>
)
