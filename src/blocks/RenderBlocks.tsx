import React from 'react'
import { Hero } from '@/components/Hero'
import type { Page } from '@/types'
import { Contact, Place } from './Contact'
import { Gallery, Quote, Split } from './Simple'
import { Cabinets, Schedule, Staff, Visit } from './Staff'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS: Record<string, unknown> = { cabinets: Cabinets, contact: Contact, gallery: Gallery, people: Staff, place: Place, quote: Quote, schedule: Schedule, split: Split, visit: Visit }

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
