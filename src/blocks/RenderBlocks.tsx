import React from 'react'

import * as B from '@/site/blocks'
import type { Block } from '@/site/types'

/** `blockType` in content/pages/*.json → component in src/site/blocks.tsx. The
 *  block's other fields are that component's props. */
const components = {
  contactCard: B.ContactCard,
  docSections: B.DocSections,
  domains: B.Domains,
  facts: B.Facts,
  hero: B.Hero,
  newsList: B.NewsList,
  newsPage: B.NewsPage,
  pageHead: B.PageHead,
  prose: B.Prose,
  sectionTables: B.SectionTables,
  split: B.Split,
  staff: B.Staff,
  steps: B.Steps,
  table: B.Table,
  works: B.Works,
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
