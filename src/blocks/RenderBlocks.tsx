import React from 'react'
import type { Block } from '@/types'
import { CaseCards, Cases, Contact, DiplomaGroups, Makes, Prices, Reach, Story, Times } from './Lab'
import { Section } from './Section'
import { Facts } from './Simple'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS: Record<string, unknown> = {
  caseCards: CaseCards,
  cases: Cases,
  contact: Contact,
  diplomas: DiplomaGroups,
  facts: Facts,
  makes: Makes,
  prices: Prices,
  reach: Reach,
  story: Story,
  text: Section,
  times: Times,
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
