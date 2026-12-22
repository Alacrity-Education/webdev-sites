import React from 'react'

import * as B from '@/site/blocks'
import type { Block } from '@/site/types'

/** `blockType` in content/ → component in src/site/blocks.tsx. The block's
 *  other fields are that component's props. */
const components = {
  cards: B.Cards,
  characters: B.Characters,
  facts: B.Facts,
  films: B.Films,
  gallery: B.Gallery,
  homeHero: B.HomeHero,
  linkGroups: B.LinkGroups,
  pageHead: B.PageHead,
  placeholder: B.Placeholder,
  posters: B.Posters,
  prose: B.Prose,
  split: B.Split,
  timeline: B.Timeline,
  years: B.Years,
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
