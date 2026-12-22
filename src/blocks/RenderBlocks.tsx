import React from 'react'

import { noBreak } from '@/utilities/noBreak'

import { Closing, Contact } from './School/Contact'
import { Documents, EnrolStatus, Fees, Papers } from './School/Enrol'
import { Gallery } from './School/Gallery'
import { Hero } from './School/Hero'
import { NewsList, NewsTeaser } from './School/News'
import { PageHead } from './School/PageHead'
import { Prose } from './School/Prose'
import { QualificationList, StudyYears } from './School/Qualifications'

/** `blockType` in content/pages/*.json → component. The fields are the component's props. */
const blockComponents = {
  closing: Closing,
  contact: Contact,
  documents: Documents,
  enrolStatus: EnrolStatus,
  fees: Fees,
  gallery: Gallery,
  hero: Hero,
  newsList: NewsList,
  newsTeaser: NewsTeaser,
  pageHead: PageHead,
  papers: Papers,
  prose: Prose,
  qualificationList: QualificationList,
  studyYears: StudyYears,
} as unknown as Record<string, React.ComponentType<Record<string, unknown>>>

export type SchoolBlock = { blockType: string } & Record<string, unknown>

export const RenderBlocks: React.FC<{ blocks: SchoolBlock[] }> = ({ blocks }) =>
  blocks.map(({ blockType, ...props }, index) => {
    const Block = blockComponents[blockType]
    if (!Block) throw new Error(`content/pages: unknown blockType "${blockType}"`)
    return <Block key={index} {...noBreak(props)} />
  })
