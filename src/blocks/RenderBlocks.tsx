import React from 'react'
import { Hero } from '@/components/Hero'
import type { Page } from '@/types'
import { Articles } from './Articles'
import { Contact } from './Contact'
import { Doors, Links } from './Links'
import { Facts, Groups, People, Placeholder, Text } from './Simple'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS: Record<string, unknown> = { articles: Articles, contact: Contact, doors: Doors, facts: Facts, groups: Groups, links: Links, people: People, placeholder: Placeholder, text: Text }

export const RenderPage: React.FC<{ page: Page }> = ({ page }) => (
  <>
    <Hero hero={page.hero} />
    {page.layout.map(({ blockType, ...props }, i) => {
      const Component = BLOCKS[blockType] as React.ComponentType<Record<string, unknown>> | undefined
      if (!Component) throw new Error(`content/pages: unknown blockType "${blockType}"`)
      return <Component key={i} {...props} />
    })}
  </>
)
