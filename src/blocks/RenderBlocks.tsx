import React from 'react'
import type { Block } from '@/types'
import { Entries } from './Entries'
import { Certificates, Contact } from './Firm'
import { Section } from './Section'
import { List } from './Simple'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS: Record<string, unknown> = {
  certificates: Certificates,
  contact: Contact,
  entries: Entries,
  list: List,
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
