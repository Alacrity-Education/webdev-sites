import React from 'react'
import { Hero } from '@/components/Hero'
import type { Page } from '@/types'
import { Cards, Gallery, List, Placeholder, Services, Split, Team, Text, Tips } from './Content'
import { Ambulance, Locations } from './Locations'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS: Record<string, unknown> = {
  ambulance: Ambulance, cards: Cards, gallery: Gallery, list: List, locations: Locations, placeholder: Placeholder,
  services: Services, split: Split, team: Team, text: Text, tips: Tips,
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
