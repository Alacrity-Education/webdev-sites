import React from 'react'
import { Hero } from '@/components/Hero'
import type { Page } from '@/types'
import { Articles, Beside, Contact, Days, Doors, Photos, Practices, Text, Visit } from './Simple'
import { Tests } from './Tests'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS: Record<string, unknown> = {
  articles: Articles, beside: Beside, contact: Contact, days: Days, doors: Doors,
  photos: Photos, practices: Practices, tests: Tests, text: Text, visit: Visit,
}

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
