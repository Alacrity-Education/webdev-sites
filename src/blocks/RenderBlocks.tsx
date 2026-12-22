import React from 'react'
import { Hero } from '@/components/Hero'
import type { Page } from '@/types'
import { Contact } from './Contact'
import { Facts, Groups, List, Placeholder, Text } from './Simple'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS: Record<string, unknown> = { contact: Contact, facts: Facts, groups: Groups, list: List, placeholder: Placeholder, text: Text }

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
