import React from 'react'
import type { Block } from '@/types'
import { Destinations, News, Timeline } from './Archive'
import { Call, Contact } from './Contact'
import { Columns, Gallery, Links, Partners, Photo, Text } from './Simple'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS: Record<string, unknown> = {
  call: Call,
  columns: Columns,
  contact: Contact,
  destinations: Destinations,
  gallery: Gallery,
  links: Links,
  news: News,
  partners: Partners,
  photo: Photo,
  text: Text,
  timeline: Timeline,
}

export const RenderBlocks: React.FC<{ blocks: Block[] }> = ({ blocks }) => (
  <>
    {blocks.map(({ blockType, ...props }, i) => {
      const Component = BLOCKS[blockType] as React.ComponentType<Record<string, unknown>> | undefined
      if (!Component) throw new Error(`content/pages: unknown blockType "${blockType}"`)
      return <Component key={i} {...props} />
    })}
  </>
)
