import React from 'react'

import * as B from '@/site/blocks'
import type { Block } from '@/site/types'

/** `blockType` in content/pages/*.json → component in src/site/blocks.tsx. The
 *  block's other fields are that component's props. */
const components = {
  beforeAfter: B.BeforeAfter,
  bullets: B.Bullets,
  contact: B.Contact,
  courseTable: B.CourseTable,
  departments: B.Departments,
  docs: B.Docs,
  eventList: B.EventList,
  exams: B.Exams,
  facts: B.Facts,
  gallery: B.Gallery,
  hero: B.Hero,
  jump: B.Jump,
  now: B.Now,
  pageHead: B.PageHead,
  partners: B.Partners,
  payment: B.Payment,
  prose: B.Prose,
  schoolYear: B.SchoolYear,
  split: B.Split,
  steps: B.Steps,
  table: B.Table,
  team: B.Team,
  todo: B.Todo,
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
