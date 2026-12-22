import React from 'react'
import type { Block } from '@/types'
import { ContactDetails } from './ContactDetails'
import { Cover } from './Cover'
import { Projects } from './Projects'
import { Lists, Placeholder, Rows, Split, Text } from './Simple'

type AnyBlock = (props: never) => React.ReactNode | Promise<React.ReactNode>

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS: Record<string, AnyBlock> = {
  contactDetails: ContactDetails,
  cover: Cover as AnyBlock,
  lists: Lists as AnyBlock,
  placeholder: Placeholder as AnyBlock,
  projects: Projects,
  rows: Rows as AnyBlock,
  split: Split as AnyBlock,
  text: Text as AnyBlock,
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
