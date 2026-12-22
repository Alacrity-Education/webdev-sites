import React from 'react'

import * as B from '@/bjt/blocks'
import type { Block } from '@/bjt/types'

/** `blockType` in content/pages/*.json → component in src/bjt/blocks.tsx. The
 *  block's other fields are that component's props. */
const components = {
  building: B.Building,
  catalogBand: B.CatalogBand,
  eventList: B.EventList,
  homeEvents: B.HomeEvents,
  homeHero: B.HomeHero,
  hoursTable: B.HoursTable,
  linkGroups: B.LinkGroups,
  pageHead: B.PageHead,
  pair: B.Pair,
  placeholder: B.Placeholder,
  prose: B.Prose,
  sectionList: B.SectionList,
  shelves: B.Shelves,
  split: B.Split,
  steps: B.Steps,
  table: B.Table,
  timeline: B.Timeline,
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
