import React from 'react'
import type { Block } from '@/types'
import { AccreditationBlock } from './Accreditation'
import { EquipmentBlock } from './Equipment'
import { PointsBlock } from './Points'
import { Questionnaires } from './Questionnaires'
import { Results } from './Results'
import { Clauses, Facts, List, Photo, Placeholder, Text } from './Simple'
import { StaffBlock } from './Staff'
import { TestsBlock, TestsTeaser } from './Tests'
import { Visit } from './Visit'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS: Record<string, unknown> = {
  accreditation: AccreditationBlock,
  clauses: Clauses,
  equipment: EquipmentBlock,
  facts: Facts,
  list: List,
  photo: Photo,
  placeholder: Placeholder,
  points: PointsBlock,
  questionnaires: Questionnaires,
  results: Results,
  staff: StaffBlock,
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
