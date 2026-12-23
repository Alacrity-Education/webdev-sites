import React from 'react'
import type { Block } from '@/types'
import { Contact } from './Contact'
import { Course } from './Course'
import { Facts, Links, List, Photos, Programmes, Standards } from './Lists'
import { Section } from './Section'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS: Record<string, unknown> = {
  contact: Contact,
  course: Course,
  facts: Facts,
  links: Links,
  list: List,
  photos: Photos,
  programmes: Programmes,
  standards: Standards,
  text: Section,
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
