import React from 'react'

import * as B from '@/bjt/blocks'
import type { Block } from '@/bjt/types'

/** `blockType` in content/pages/*.json → component in src/bjt/blocks.tsx. The
 *  block's other fields are that component's props. */
const components = {
  cards: B.Cards,
  eventList: B.EventList,
  floors: B.Floors,
  homeEvents: B.HomeEvents,
  homeHero: B.HomeHero,
  hoursTable: B.HoursTable,
  linkGroups: B.LinkGroups,
  pageHead: B.PageHead,
  placeholder: B.Placeholder,
  prose: B.Prose,
  sectionList: B.SectionList,
  split: B.Split,
  steps: B.Steps,
  table: B.Table,
  timeline: B.Timeline,
  todayHours: B.TodayHours,
} as unknown as Record<string, React.FC<Record<string, unknown>>>

export const RenderBlocks: React.FC<{ blocks: Block[] }> = ({ blocks }) => (
  <>
    {blocks.map(({ blockType, ...props }, i) => {
      const Component = components[blockType]
      if (!Component) throw new Error(`RenderBlocks: unknown blockType "${blockType}"`)
      return <Component key={i} {...props} />
    })}
  </>
)
