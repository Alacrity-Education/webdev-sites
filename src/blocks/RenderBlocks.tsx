import React from 'react'
import type { Block } from '@/types'
import { Documents } from './Documents'
import { Facts } from './Facts'
import { Lists } from './Lists'
import { Placeholder } from './Placeholder'
import { Steps } from './Steps'
import { Table } from './Table'
import { Tasks } from './Tasks'
import { Text } from './Text'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  documents: Documents,
  facts: Facts,
  lists: Lists,
  placeholder: Placeholder,
  steps: Steps,
  table: Table,
  tasks: Tasks,
  text: Text,
} as unknown as Record<string, React.ComponentType<Record<string, unknown>>>

export const RenderBlocks: React.FC<{ blocks: Block[] }> = ({ blocks }) => (
  <>
    {blocks.map(({ blockType, ...props }, i) => {
      const Component = BLOCKS[blockType]
      if (!Component) throw new Error(`content/pages: unknown blockType "${blockType}"`)
      return <Component key={i} {...props} />
    })}
  </>
)
