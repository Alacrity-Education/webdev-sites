import React from 'react'
import type { Block, Strings } from '@/types'
import { Contact, Permit } from './Firm'
import { Columns, List } from './Lists'
import { Section } from './Section'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS: Record<string, unknown> = { columns: Columns, contact: Contact, list: List, permit: Permit, text: Section }

export const RenderBlocks: React.FC<{ blocks: Block[]; t: Strings }> = ({ blocks, t }) => (
  <>
    {blocks.map(({ blockType, ...props }, i) => {
      const Component = BLOCKS[blockType] as React.ComponentType<Record<string, unknown>> | undefined
      if (!Component) throw new Error(`content/pages: unknown blockType "${blockType}"`)
      return <Component key={i} t={t} {...props} />
    })}
  </>
)
