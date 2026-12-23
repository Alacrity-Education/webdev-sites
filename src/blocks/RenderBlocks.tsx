import React from 'react'
import type { Block } from '@/types'
import { Contact } from './Contact'
import { Day } from './Day'
import { Aside, Facts, Links, List, Placeholder, Services, Text } from './Simple'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS: Record<string, unknown> = {
  aside: Aside,
  contact: Contact,
  day: Day,
  facts: Facts,
  links: Links,
  list: List,
  placeholder: Placeholder,
  services: Services,
  text: Text,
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
