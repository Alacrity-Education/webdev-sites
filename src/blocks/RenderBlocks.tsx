import React from 'react'

import * as B from '@/bjdb/blocks'
import type { Block } from '@/bjdb/types'

/** `blockType` in content/pages/*.json → component in src/bjdb/blocks.tsx. The
 *  block's other fields are that component's props. */
const components = {
  books: B.Books,
  cards: B.Cards,
  contacts: B.Contacts,
  eventList: B.EventList,
  gallery: B.Gallery,
  homeEvents: B.HomeEvents,
  homeHero: B.HomeHero,
  hoursTable: B.HoursTable,
  issues: B.Issues,
  linkGroups: B.LinkGroups,
  names: B.Names,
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
