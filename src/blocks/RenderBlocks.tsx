import React from 'react'
import type { Block } from '@/types'
import { Contact, Reach, Specialties } from './Clinic'
import { Section } from './Section'
import { Facts, List } from './Simple'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS: Record<string, unknown> = {
  contact: Contact,
  facts: Facts,
  list: List,
  reach: Reach,
  specialties: Specialties,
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
