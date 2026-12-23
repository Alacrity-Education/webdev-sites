import React from 'react'
import type { Block } from '@/types'
import { Cards } from './Cards'
import { HoursBlock, Visit } from './Contact'
import { Facts, Lists, Photos, Placeholder, Split, Text } from './Simple'
import { Directory, DoctorsBlock, ScheduleBlock, SpecialtiesBlock } from './Specialties'
import { TestsBlock } from './Tests'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS: Record<string, unknown> = {
  cards: Cards,
  directory: Directory,
  doctors: DoctorsBlock,
  facts: Facts,
  hours: HoursBlock,
  lists: Lists,
  photos: Photos,
  placeholder: Placeholder,
  schedule: ScheduleBlock,
  specialties: SpecialtiesBlock,
  split: Split,
  tests: TestsBlock,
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
