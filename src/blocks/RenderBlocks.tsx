import React from 'react'
import type { Block } from '@/types'
import { Cards, Job, Letters, List, Measure, Photo, Placeholder, Text, Timeline } from './Simple'
import { HoursBlock, Visit } from './Visit'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS: Record<string, unknown> = {
  cards: Cards,
  hours: HoursBlock,
  job: Job,
  letters: Letters,
  list: List,
  measure: Measure,
  photo: Photo,
  placeholder: Placeholder,
  text: Text,
  timeline: Timeline,
  visit: Visit,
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
