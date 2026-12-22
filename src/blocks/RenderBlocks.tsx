import React from 'react'
import type { Block } from '@/types'
import { Contact } from './Contact'
import { DoctorsBlock, Specialties } from './Doctors'
import { PointsBlock } from './Points'
import { Services } from './Services'
import { Facts, List, Placeholder, Text } from './Simple'
import { Visit } from './Visit'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS: Record<string, unknown> = {
  contact: Contact,
  doctors: DoctorsBlock,
  facts: Facts,
  list: List,
  placeholder: Placeholder,
  points: PointsBlock,
  services: Services,
  specialties: Specialties,
  text: Text,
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
