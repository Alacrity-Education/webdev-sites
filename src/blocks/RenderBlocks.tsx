import React from 'react'
import { Hero } from '@/components/Hero'
import type { Page } from '@/types'
import { Call, Place } from './Place'
import { Directory, Services } from './Services'
import { Groups, Placeholder } from './Simple'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS: Record<string, unknown> = { call: Call, directory: Directory, groups: Groups, place: Place, placeholder: Placeholder, services: Services }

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
