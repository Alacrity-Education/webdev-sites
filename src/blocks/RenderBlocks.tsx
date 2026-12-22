import React from 'react'
import { Hero } from '@/components/Hero'
import type { Page } from '@/types'
import { Cities, Partners, Points } from './Places'
import { Placeholder } from './Section'
import { Cards, Facts, Models, Photo, Products, Steps, Text } from './Simple'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS: Record<string, unknown> = {
  cards: Cards, cities: Cities, facts: Facts, models: Models, partners: Partners, photo: Photo,
  placeholder: Placeholder, points: Points, products: Products, steps: Steps, text: Text,
}

export const RenderPage: React.FC<{ page: Page }> = ({ page }) => (
  <>
    <Hero front={page.slug === 'home'} hero={page.hero} />
    {page.layout.map(({ blockType, ...props }, i) => {
      const Component = BLOCKS[blockType] as React.ComponentType<Record<string, unknown>> | undefined
      if (!Component) throw new Error(`content/pages: unknown blockType "${blockType}"`)
      return <Component key={i} {...props} />
    })}
  </>
)
