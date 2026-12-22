import React from 'react'
import type { Block } from '@/types'
import { Consultations } from './Consultations'
import { Contact } from './Contact'
import { Questionnaires } from './Questionnaires'
import { Clauses, Facts, List, Placeholder, Team, Text } from './Simple'
import { StaffBlock } from './Staff'
import { TestsBlock, TestsTeaser } from './Tests'
import { Visit } from './Visit'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS: Record<string, unknown> = {
  clauses: Clauses,
  consultations: Consultations,
  contact: Contact,
  facts: Facts,
  list: List,
  placeholder: Placeholder,
  questionnaires: Questionnaires,
  staff: StaffBlock,
  tests: TestsBlock,
  testsTeaser: TestsTeaser,
  team: Team,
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
