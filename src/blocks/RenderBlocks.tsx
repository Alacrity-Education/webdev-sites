import React from 'react'

import * as B from '@/site/blocks'
import type { Block } from '@/site/types'

/** `blockType` in content/pages/*.json → component in src/site/blocks.tsx. The
 *  block's other fields are that component's props. */
const components = {
  albumList: B.AlbumList,
  contact: B.Contact,
  event: B.EventSection,
  galleries: B.Galleries,
  homeHero: B.HomeHero,
  listen: B.Listen,
  news: B.News,
  pageHead: B.PageHead,
  people: B.People,
  photoCards: B.PhotoCards,
  placeholder: B.Placeholder,
  prose: B.Prose,
  quotes: B.Quotes,
  soloists: B.Soloists,
  split: B.Split,
  timeline: B.Timeline,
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
