import React from 'react'
import { Hero } from '@/components/Hero'
import type { Page } from '@/types'
import { Contact } from './Contact'
import { Placeholder, Section } from './Section'
import { Articles, Brands, Facts, Split, Steps, Tiles } from './Simple'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS: Record<string, unknown> = { articles: Articles, brands: Brands, contact: Contact, facts: Facts, placeholder: Placeholder, split: Split, steps: Steps, text: Section, tiles: Tiles }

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
