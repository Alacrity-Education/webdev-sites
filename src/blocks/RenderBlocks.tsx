import React from 'react'
import { HomeHero, PageHead } from '@/components/Hero'
import type { Page } from '@/types'
import { Contact } from './Contact'
import { AskFirst, CourseIndex, Courses } from './Courses'
import { Dated, Events } from './Events'
import { Feature, Photos } from './Photos'
import { Facts, Groups, List, Placeholder, Text } from './Simple'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS: Record<string, unknown> = {
  askFirst: AskFirst,
  contact: Contact,
  courseIndex: CourseIndex,
  courses: Courses,
  dated: Dated,
  events: Events,
  facts: Facts,
  feature: Feature,
  groups: Groups,
  list: List,
  photos: Photos,
  placeholder: Placeholder,
  text: Text,
}

export const RenderPage: React.FC<{ page: Page }> = ({ page }) => (
  <>
    {page.slug === 'home' ? <HomeHero hero={page.hero} /> : <PageHead hero={page.hero} />}
    {page.layout.map(({ blockType, ...props }, i) => {
      const Component = BLOCKS[blockType] as React.ComponentType<Record<string, unknown>> | undefined
      if (!Component) throw new Error(`content/pages: unknown blockType "${blockType}"`)
      return <Component key={i} {...props} />
    })}
  </>
)
