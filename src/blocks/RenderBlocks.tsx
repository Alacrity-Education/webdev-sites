import React from 'react'

import * as B from '@/bjbraila/blocks'
import type { Block } from '@/bjbraila/types'

/** `blockType` in content/pages/*.json → component in src/bjbraila/blocks.tsx. The
 *  block's other fields are that component's props. */
const components = {
  bibliography: B.Bibliography,
  columns: B.Columns,
  contacts: B.Contacts,
  covers: B.Covers,
  events: B.Events,
  homeHero: B.HomeHero,
  linkGroups: B.LinkGroups,
  pageHead: B.PageHead,
  placeholder: B.Placeholder,
  places: B.Places,
  prose: B.Prose,
  quote: B.Quote,
  sectionCards: B.SectionCards,
  steps: B.Steps,
  table: B.Table,
  timeline: B.Timeline,
  todayAndTasks: B.TodayAndTasks,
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
