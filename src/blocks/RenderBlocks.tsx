import React from 'react'
import type { Block } from '@/types'
import { AccreditationBlock } from './Accreditation'
import { Contact } from './Contact'
import { EquipmentBlock } from './Equipment'
import { PracticeWeek } from './PracticeWeek'
import { Questionnaires } from './Questionnaires'
import { Results } from './Results'
import { Cards, Clauses, Facts, List, Placeholder, Text } from './Simple'
import { TestsBlock, TestsTeaser } from './Tests'
import { Visit } from './Visit'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS: Record<string, unknown> = {
  accreditation: AccreditationBlock,
  cards: Cards,
  clauses: Clauses,
  contact: Contact,
  equipment: EquipmentBlock,
  facts: Facts,
  list: List,
  placeholder: Placeholder,
  practiceWeek: PracticeWeek,
  questionnaires: Questionnaires,
  results: Results,
  tests: TestsBlock,
  testsTeaser: TestsTeaser,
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
