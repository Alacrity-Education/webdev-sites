import React from 'react'
import { HomeHero, PageHead } from '@/components/Hero'
import type { Page } from '@/types'
import { Contact } from './Contact'
import { News } from './News'
import { Facts, Groups, List, Placeholder, Text } from './Simple'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS: Record<string, unknown> = { contact: Contact, facts: Facts, groups: Groups, list: List, news: News, placeholder: Placeholder, text: Text }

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
