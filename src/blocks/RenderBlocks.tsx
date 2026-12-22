import React from 'react'

import { noBreak } from '@/utilities/noBreak'

import { ClassGrid, ClassIndex } from './School/ClassIndex'
import { Closing, Contact } from './School/Contact'
import { Calendar, EnrolStatus, Fees, Papers, Steps } from './School/Enrol'
import { Hero } from './School/Hero'
import { NewsList, NewsTeaser } from './School/News'
import { PageHead } from './School/PageHead'
import { NameGroups, Prose } from './School/Prose'
import { Rooms } from './School/Rooms'
import { Teachers } from './School/Teachers'
import { Tests, TestTeaser } from './School/Tests'

/** `blockType` in content/pages/*.json → component. The fields are the component's props. */
const blockComponents = {
  calendar: Calendar,
  classGrid: ClassGrid,
  classIndex: ClassIndex,
  closing: Closing,
  contact: Contact,
  enrolStatus: EnrolStatus,
  fees: Fees,
  hero: Hero,
  nameGroups: NameGroups,
  newsList: NewsList,
  newsTeaser: NewsTeaser,
  pageHead: PageHead,
  papers: Papers,
  prose: Prose,
  rooms: Rooms,
  steps: Steps,
  teachers: Teachers,
  testTeaser: TestTeaser,
  tests: Tests,
} as unknown as Record<string, React.ComponentType<Record<string, unknown>>>

export type SchoolBlock = { blockType: string } & Record<string, unknown>

export const RenderBlocks: React.FC<{ blocks: SchoolBlock[] }> = ({ blocks }) =>
  blocks.map(({ blockType, ...props }, index) => {
    const Block = blockComponents[blockType]
    if (!Block) throw new Error(`content/pages: unknown blockType "${blockType}"`)
    return <Block key={index} {...noBreak(props)} />
  })
