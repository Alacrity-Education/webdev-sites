import React from 'react'
import type { Block } from '@/types'
import { Contact, People, Testimonials, Timeline } from './Firm'
import { List, Partners, Questions, Services, Tags } from './Lists'
import { Section } from './Section'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS: Record<string, unknown> = {
  contact: Contact,
  list: List,
  partners: Partners,
  people: People,
  questions: Questions,
  services: Services,
  tags: Tags,
  testimonials: Testimonials,
  text: Section,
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
