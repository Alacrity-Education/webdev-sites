import React from 'react'

import * as B from '@/site/blocks'
import type { Block } from '@/site/types'

/** `blockType` in content/pages/*.json → component in src/site/blocks.tsx. The
 *  block's other fields are that component's props. */
const components = {
  albums: B.Albums,
  contact: B.Contact,
  eventList: B.EventList,
  facts: B.Facts,
  figures: B.Figures,
  floors: B.Floors,
  gallery: B.Gallery,
  homeEvents: B.HomeEvents,
  homeHero: B.HomeHero,
  linkGroups: B.LinkGroups,
  notice: B.NoticeStrip,
  pageHead: B.PageHead,
  placeholder: B.Placeholder,
  prose: B.Prose,
  sectionList: B.SectionList,
  split: B.Split,
  staff: B.Staff,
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
