import React from 'react'

import * as B from '@/bjcs/blocks'
import type { Block } from '@/bjcs/types'

/** `blockType` in content/pages/*.json → component in src/bjcs/blocks.tsx. The
 *  block's other fields are that component's props. */
const components = {
  cards: B.Cards,
  eventList: B.EventList,
  faq: B.Faq,
  homeHero: B.HomeHero,
  linkGroups: B.LinkGroups,
  news: B.News,
  pageHead: B.PageHead,
  placeholder: B.Placeholder,
  prose: B.Prose,
  quote: B.Quote,
  sectionList: B.SectionList,
  services: B.Services,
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
