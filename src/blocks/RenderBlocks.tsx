import React from 'react'

import type { Block } from '@/site/types'
import * as B from './blocks'

/** `blockType` in content/pages/*.json → component in ./blocks.tsx. The block's
 *  other fields are that component's props. */
const components = {
  documents: B.Documents,
  events: B.Events,
  facts: B.Facts,
  faq: B.Faq,
  gallery: B.Gallery,
  homeHero: B.HomeHero,
  hours: B.HoursTable,
  list: B.List,
  news: B.News,
  pageHead: B.PageHead,
  payment: B.Payment,
  permit: B.Permit,
  placeholder: B.Placeholder,
  prose: B.Prose,
  split: B.Split,
  table: B.Table,
  trails: B.Trails,
  visit: B.Visit,
  zoneMap: B.ZoneMap,
} as unknown as Record<string, React.FC<Record<string, unknown>>>

export const RenderBlocks: React.FC<{ blocks: Block[] }> = ({ blocks }) => (
  <>
    {blocks.map(({ blockType, ...props }, i) => {
      const Component = components[blockType]
      if (!Component) throw new Error(`RenderBlocks: unknown blockType "${blockType}"`)
      return <Component key={i} {...props} />
    })}
  </>
)
