import React from 'react'

import * as B from '@/heniu/blocks'
import type { Block } from '@/heniu/types'

/** `blockType` in content/pages/*.json → component in src/heniu/blocks.tsx. The
 *  block's other fields are that component's props. */
const components = {
  answers: B.Answers,
  categories: B.Categories,
  contact: B.Contact,
  documents: B.Documents,
  homeHero: B.HomeHero,
  pageHead: B.PageHead,
  prose: B.Prose,
  table: B.Table,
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
