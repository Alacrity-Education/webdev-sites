import React from 'react'
import { Hero } from '@/components/Hero'
import type { Page } from '@/types'
import { Articles } from './Articles'
import { Contact } from './Contact'
import { Prices } from './Prices'
import { Facts, Groups, People, Placeholder, Text } from './Simple'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS: Record<string, unknown> = { articles: Articles, contact: Contact, facts: Facts, groups: Groups, people: People, placeholder: Placeholder, prices: Prices, text: Text }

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
