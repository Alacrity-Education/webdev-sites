import React from 'react'

import * as B from '@/site/blocks'
import type { Block } from '@/site/types'

/** `blockType` in content/pages/*.json → component in src/site/blocks.tsx. The
 *  block's other fields are that component's props. */
const components = {
  cards: B.Cards,
  cleaningDay: B.CleaningDay,
  columns: B.Columns,
  covers: B.Covers,
  events: B.Events,
  excerpts: B.Excerpts,
  gallery: B.Gallery,
  homeHero: B.HomeHero,
  hours: B.Hours,
  linkGroups: B.LinkGroups,
  pageHead: B.PageHead,
  placeholder: B.Placeholder,
  places: B.Places,
  prose: B.Prose,
  quote: B.Quote,
  split: B.Split,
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
