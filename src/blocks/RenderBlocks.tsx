import React from 'react'

import * as B from '@/site/blocks'
import type { Block } from '@/site/types'

/** `blockType` in content/pages/*.json → component in src/site/blocks.tsx. The
 *  block's other fields are that component's props. */
const components = {
  archive: B.Archive,
  courseList: B.CourseList,
  docs: B.Docs,
  eventList: B.EventList,
  facts: B.Facts,
  hero: B.Hero,
  pageHead: B.PageHead,
  payment: B.Payment,
  places: B.Places,
  prose: B.Prose,
  schoolYear: B.SchoolYear,
  split: B.Split,
  table: B.Table,
  teachers: B.Teachers,
  todo: B.Todo,
  works: B.Works,
  yearNow: B.YearNow,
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
