import React from 'react'
import type { Block } from '@/types'
import { Call, Contact } from './Contact'
import { Columns, Gallery, Group, Links, Photo } from './Simple'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS: Record<string, unknown> = {
  call: Call,
  columns: Columns,
  contact: Contact,
  gallery: Gallery,
  group: Group,
  links: Links,
  photo: Photo,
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
